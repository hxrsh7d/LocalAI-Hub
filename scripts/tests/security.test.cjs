// Security regression tests: boot the real server on a free port and attack it the way a malicious web page
// or local process would. Run with: node --test scripts/tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const net = require("node:net");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const { spawn } = require("node:child_process");

const SERVER = path.join(__dirname, "..", "server", "serve.cjs");
let child;
let port;

function freePort() {
  return new Promise((resolve) => {
    const s = net.createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}

// Raw request so we can send an un-normalised path and spoof Host/Origin headers
function request({ method = "GET", urlPath = "/", headers = {}, body }) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, method, path: urlPath, headers: { ...headers } }, (res) => {
      let data = "";
      res.setEncoding("utf8");
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

test.before(async () => {
  port = await freePort();
  child = spawn(process.execPath, [SERVER], { env: { ...process.env, PORT: String(port) }, stdio: ["ignore", "pipe", "pipe"] });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("server did not start")), 20000);
    child.stdout.on("data", (d) => { if (String(d).includes("Waiting for model load")) { clearTimeout(timer); resolve(); } });
    child.on("exit", (code) => reject(new Error(`server exited early (${code})`)));
  });
});

test.after(() => { if (child) child.kill("SIGKILL"); });

const sameOrigin = () => ({ Origin: `http://127.0.0.1:${port}` });

test("same-origin API requests work", async () => {
  const res = await request({ urlPath: "/api/health", headers: sameOrigin() });
  assert.equal(res.status, 200);
});

test("no wildcard CORS header is ever sent", async () => {
  const res = await request({ urlPath: "/api/health" });
  assert.equal(res.headers["access-control-allow-origin"], undefined);
});

test("cross-origin text/plain POST (CSRF) is rejected", async () => {
  const res = await request({
    method: "POST", urlPath: "/api/stop-backend", body: "{}",
    headers: { Origin: "https://evil.example", "Content-Type": "text/plain" },
  });
  assert.equal(res.status, 403);
});

test("DNS-rebinding Host header is rejected", async () => {
  const res = await request({ urlPath: "/api/hardware-specs", headers: { Host: "attacker.example" } });
  assert.equal(res.status, 403);
});

test("Sec-Fetch-Site: cross-site is rejected", async () => {
  const res = await request({ urlPath: "/api/health", headers: { "Sec-Fetch-Site": "cross-site" } });
  assert.equal(res.status, 403);
});

test("JSON endpoints refuse text/plain bodies even from the same origin", async () => {
  const res = await request({
    method: "POST", urlPath: "/api/cleanup", body: "{}",
    headers: { ...sameOrigin(), "Content-Type": "text/plain" },
  });
  assert.equal(res.status, 400);
});

test("static server does not allow path traversal", async () => {
  const marker = "Offline-100%"; // appears in README.md only
  for (const p of ["/../../README.md", "/../../../../../../../../../../../../etc/passwd", "/%2e%2e/%2e%2e/README.md", "/..%2f..%2fREADME.md"]) {
    const res = await request({ urlPath: p, headers: sameOrigin() });
    assert.ok(!res.body.includes(marker), `leaked README via ${p}`);
    assert.ok(!res.body.includes("root:x:0:0"), `leaked /etc/passwd via ${p}`);
  }
});

test("model download rejects shell metacharacters in the file name (no command injection)", async () => {
  const canary = path.join(os.tmpdir(), `localai-hub-canary-${process.pid}`);
  const url = `https://example.com/y$(touch$IFS$9${canary.replace(/\//g, "")}).zip`;
  const res = await request({
    method: "POST", urlPath: "/api/download-model",
    headers: { ...sameOrigin(), "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  assert.equal(res.status, 400);
  assert.ok(!fs.existsSync(canary));
});

test("model download refuses local/private network addresses (SSRF)", async () => {
  for (const host of ["127.0.0.1", "localhost", "169.254.169.254", "10.0.0.5", "192.168.1.1"]) {
    const res = await request({
      method: "POST", urlPath: "/api/download-model",
      headers: { ...sameOrigin(), "Content-Type": "application/json" },
      body: JSON.stringify({ url: `http://${host}/model.safetensors` }),
    });
    assert.equal(res.status, 400, host);
  }
});

test("web-search page fetcher blocks private addresses", async () => {
  const { fetchPageContent } = require("../search/content.js");
  for (const u of ["http://127.0.0.1/", "http://localhost/", "http://169.254.169.254/", "http://10.1.2.3/"]) {
    await assert.rejects(() => fetchPageContent(u), /blocked/i, u);
  }
});

test("tar extractor refuses entries that escape the destination", () => {
  const { spawnSync } = require("node:child_process");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "localai-tar-"));
  const py = `
import tarfile, io, sys
t = tarfile.open(sys.argv[1], "w:gz")
i = tarfile.TarInfo("top/ok.txt"); i.size = 2; t.addfile(i, io.BytesIO(b"ok"))
i = tarfile.TarInfo("top/../../escaped.txt"); i.size = 2; t.addfile(i, io.BytesIO(b"no"))
l = tarfile.TarInfo("top/evil"); l.type = tarfile.SYMTYPE; l.linkname = "/etc/passwd"; t.addfile(l)
t.close()`;
  const archive = path.join(dir, "a.tar.gz");
  const made = spawnSync("python3", ["-c", py, archive]);
  if (made.status !== 0) return; // python3 unavailable: skip
  const dest = path.join(dir, "out");
  const run = spawnSync("python3", ["-I", path.join(__dirname, "..", "setup", "extract_tar.py"), "--archive", archive, "--dest", dest, "--strip-components", "1"]);
  assert.notEqual(run.status, 0, String(run.stderr));
  assert.ok(!fs.existsSync(path.join(dir, "escaped.txt")));
  assert.ok(!fs.existsSync(path.join(dest, "evil")));
});

test("checksum manifest is well formed and covers the pinned assets", () => {
  const lines = fs.readFileSync(path.join(__dirname, "..", "config", "checksums.txt"), "utf8").split("\n").filter((l) => l && !l.startsWith("#"));
  assert.ok(lines.length >= 25);
  for (const line of lines) assert.match(line, /^[0-9a-f]{64} {2}\S+ {2}\S+$/);
});
