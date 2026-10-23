"""Build the photo-led home and shared collapsed navigation after prepare-search."""
from pathlib import Path
import json
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[1];dist=root/'dist';base='https://cimamatography.com'
s=BeautifulSoup((dist/'about/index.html').read_text(),'html.parser')
s.body['class']=['home-page'];s.select_one('#about .eyebrow').decompose()
s.select_one('#about h1').name='h2'
hero='''<section class="home-hero" aria-label="sima omarkulova’s studio"><img src="/images/studio-1600.webp" srcset="/images/studio-800.webp 800w, /images/studio-1600.webp 1600w, /images/studio-2400.webp 2400w" sizes="100vw" width="3637" height="2433" fetchpriority="high" alt="Paintings, drawings and art materials in sima omarkulova’s studio"/><h1>sima omarkulova</h1><a class="hero-scroll" href="#about" aria-label="Meet sima">↓</a></section>'''
s.main.insert(0,BeautifulSoup(hero,'html.parser'))
s.main.append(BeautifulSoup((root/'scripts/home-paintings.html').read_text(),'html.parser'))
s.find('link',rel='canonical')['href']=base+'/'
s.find('meta',property='og:url')['content']=base+'/'
s.find('meta',property='og:image')['content']=base+'/images/studio-1600.webp'
s.find('meta',property='og:image:alt')['content']='sima omarkulova’s studio'
ld=s.find('script',type='application/ld+json');graph=json.loads(ld.string)
for entry in graph['@graph']:
 if entry.get('@type')=='ProfilePage':entry['url']=base+'/';entry['@id']=base+'/#page'
ld.string=json.dumps(graph,ensure_ascii=False)
(dist/'index.html').write_text(str(s))
for p in dist.rglob('index.html'):
 page=BeautifulSoup(p.read_text(),'html.parser');header=page.header
 if header:
  header.clear();header['class']=['site-header']
  header.append(BeautifulSoup('''<a class="wordmark" aria-label="sima omarkulova — home" href="/">sima omarkulova</a><details class="site-menu"><summary aria-label="Open navigation"><span></span><span></span></summary><nav aria-label="Main navigation"><a href="/">Home</a><a href="/works">Works</a><a href="/exhibitions">Exhibitions</a><a href="/projects">Projects</a><a href="/press">Press</a><a href="/contact">Contact</a></nav></details>''','html.parser'))
 for a in page.select('a[href="/about"]'):a['href']='/#about'
 for script in page.select('script[src^="/app.js"]'):script['src']='/app.js?v=portfolio-move'
 for css in page.select('link[href^="/style.css"]'):css['href']='/style.css?v=about-spacing'
 for ld in page.select('script[type="application/ld+json"]'):ld.string=ld.string.replace(base+'/about',base+'/')
 p.write_text(str(page))
sitemap=dist/'sitemap.xml';sitemap.write_text(sitemap.read_text().replace(base+'/about',base+'/'))
for name in ['llms.txt','llms-full.txt']:
 p=dist/name;p.write_text(p.read_text().replace(base+'/about',base+'/'))

p=dist/"llms-full.txt"
p.write_text(p.read_text()+"\n## Paintings on Home\n"+BeautifulSoup((root/"scripts/home-paintings.html").read_text(),"html.parser").get_text(" ",strip=True)+"\n## Illustrations in Works\n"+BeautifulSoup((dist/"works/index.html").read_text(),"html.parser").select_one("#illustrations").get_text(" ",strip=True)+"\n")
