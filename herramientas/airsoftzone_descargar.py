import re, json, sys, os, subprocess, time, html
from concurrent.futures import ThreadPoolExecutor
urls=[l.strip() for l in open(sys.argv[1]) if l.strip()]
out=sys.argv[2]
done=set()
if os.path.exists(out):
    for l in open(out):
        try: done.add(json.loads(l)['url'])
        except: pass
urls=[u for u in urls if u not in done]
def get(u):
    for i in range(3):
        r=subprocess.run(['curl','-s','--compressed','-m','40','-A','Mozilla/5.0 (compatible; ReviewAirsoftCatalog/1.0)',u],capture_output=True)
        if r.returncode==0 and len(r.stdout)>5000: return r.stdout.decode('utf8','replace')
        time.sleep(3*(i+1))
    return None
def parse(u,h):
    d={'url':u}
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try: j=json.loads(m)
        except: continue
        for x in (j if isinstance(j,list) else [j]):
            if x.get('@type')=='Product':
                d['name']=x.get('name'); d['brand']=(x.get('brand') or {}).get('name'); d['img']=(x.get('image') or [None])[0]
                d['gtin']=x.get('gtin13'); d['desc']=x.get('description','')[:4000]
                o=(x.get('offers') or [{}]); o=o[0] if isinstance(o,list) else o
                d['price']=o.get('price'); d['sku']=o.get('sku'); d['avail']=(o.get('availability') or '').split('/')[-1]
    i=h.find('breadcrumb breadcrumb-list')
    if i>0: d['bc']=[t.strip() for t in re.findall(r'breadcrumb-title">\s*([^<]+)',h[i:i+6000])][1:-1]
    i=h.find('product-detail-properties')
    if i>0:
        s=h[i:i+30000]; j=s.find('Reviews'); s=s[:j] if j>0 else s
        t=[html.unescape(re.sub(r'\s+',' ',x)).strip() for x in re.split(r'<[^>]+>',s)]
        t=[x for x in t if x]
        props={}
        for k in range(len(t)-1):
            if t[k].endswith(':') and not t[k+1].endswith(':'): props[t[k][:-1]]=t[k+1]
        d['props']=props
    return d
def work(u):
    time.sleep(0.4)
    h=get(u)
    return parse(u,h) if h else {'url':u,'error':1}
with open(out,'a') as f, ThreadPoolExecutor(8) as ex:
    for n,d in enumerate(ex.map(work,urls)):
        f.write(json.dumps(d,ensure_ascii=False)+'\n'); f.flush()
        if n%200==0: print(n,len(urls),flush=True)
