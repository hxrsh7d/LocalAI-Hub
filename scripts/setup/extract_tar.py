#!/usr/bin/env python3
import os,sys,shutil,tarfile,argparse
def safe(base,name):
 n=str(name).replace("\\","/")
 if n.startswith("/") or (len(n)>1 and n[1]==":") or any(x==".." for x in n.split("/")): raise ValueError(f"Unsafe archive path: {name!r}")
 t=os.path.realpath(os.path.join(base,*[x for x in n.split("/") if x not in ("",".")]))
 if t!=base and not t.startswith(base+os.sep): raise ValueError(f"Archive path escapes destination: {name!r}")
 return t,"/".join(x for x in n.split("/") if x not in ("","."))
def main():
 ap=argparse.ArgumentParser();ap.add_argument("--archive",required=True);ap.add_argument("--dest",required=True);ap.add_argument("--strip-components",type=int,default=0);a=ap.parse_args();os.makedirs(a.dest,exist_ok=True);base=os.path.realpath(a.dest)
 try:
  with tarfile.open(a.archive,"r:*") as tar:
   entries=[]
   for m in tar.getmembers():
    parts=m.name.replace("\\","/").split("/")
    if len(parts)<=a.strip_components: continue
    stripped="/".join(parts[a.strip_components:])
    if not stripped: continue
    target,safe_name=safe(base,stripped)
    if m.issym() or m.islnk():
     lt=m.linkname.replace("\\","/")
     if lt.startswith("/") or any(x==".." for x in lt.split("/")): raise ValueError(f"Unsafe link target: {m.linkname!r}")
     linkabs=os.path.realpath(os.path.join(os.path.dirname(target),lt))
     if linkabs!=base and not linkabs.startswith(base+os.sep): raise ValueError(f"Link escapes destination: {m.name!r}")
    m.name=safe_name;entries.append((m,target))
   for m,t in entries:
    if m.issym() or m.islnk(): continue
    if m.isdir(): os.makedirs(t,exist_ok=True);continue
    if not m.isfile(): raise ValueError(f"Unsupported tar member: {m.name!r}")
    os.makedirs(os.path.dirname(t),exist_ok=True)
    src=tar.extractfile(m)
    if src is None: raise ValueError(f"Unreadable tar member: {m.name!r}")
    with src,open(t,"wb") as out: shutil.copyfileobj(src,out)
    try: os.chmod(t,m.mode&0o7777)
    except OSError: pass
   for m,t in entries:
    if not (m.issym() or m.islnk()): continue
    os.makedirs(os.path.dirname(t),exist_ok=True)
    if os.path.lexists(t): os.unlink(t)
    lt=m.linkname.replace("\\","/")
    os.symlink(lt,t)
  print("Extraction completed successfully.")
 except Exception as e: print(f"Error extracting archive: {e}",file=sys.stderr);sys.exit(1)
if __name__=="__main__": main()
