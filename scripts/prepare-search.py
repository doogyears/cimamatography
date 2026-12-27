"""Regenerate crawlable portfolio pages from works.js. Requires beautifulsoup4."""
from pathlib import Path
from bs4 import BeautifulSoup
import json, subprocess, html
root=Path(__file__).resolve().parents[1]; dist=root/'dist'; base='https://cimamatography.com'
works=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm');process.stdout.write(vm.runInNewContext(fs.readFileSync('dist/works.js','utf8')+'; JSON.stringify(works)'));"],cwd=root))
esc=lambda s:html.escape(str(s),quote=True)
labels={'painting':'Painting','drawing':'Drawing','textile':'Felt'}
person={'@type':'Person','@id':base+'/#artist','name':'sima omarkulova','alternateName':['sima omarkulova','Symbat Omarkulova','сима омаркулова','сымбат омаркулова','cimamatography'],'url':base+'/about','jobTitle':'Artist and writer','description':'sima omarkulova, whose full name is Symbat Omarkulova, is an artist and writer from Almaty, Kazakhstan. She works with painting, felt, illustration, children’s books and cinema-themed projects.','homeLocation':{'@type':'Place','name':'Almaty, Kazakhstan'},'sameAs':['https://www.instagram.com/cimamatography/','https://radiocimamatography.tilda.ws/']}
site={'@type':'WebSite','@id':base+'/#website','url':base+'/','name':'sima omarkulova','alternateName':'cimamatography','publisher':{'@id':person['@id']}}
def schemawork(w):
 d={'@type':'VisualArtwork','@id':base+'/works/'+w['id']+'#artwork','url':base+'/works/'+w['id'],'name':w['title'],'creator':{'@id':person['@id']},'image':base+'/images/wall/'+w['id']+'.webp','artform':labels[w['category']]}
 if w.get('medium'):d['artMedium']=w['medium']
 if w.get('year'):d['dateCreated']=w['year']
 d['description']=' · '.join(x for x in [w.get('medium',labels[w['category']]),w.get('size'),w.get('collection'),w.get('description')] if x)
 if w.get('collection'):d['isPartOf']={'@type':'CreativeWorkSeries','name':w['collection']}
 return d
def price(w):
 return 'sold' if w.get('sold') else ''
def card(w):
 caption=' · '.join(x for x in [w.get('medium',labels[w['category']]),w.get('collection'),w.get('size'),price(w)] if x)
 return f'<a class="card" href="/works/{w["id"]}" data-work="{w["id"]}"><span class="image-wrap"><img src="/images/wall/{w["id"]}.webp" alt="{esc(w["title"])} — sima omarkulova" loading="lazy" width="600" height="800"><span class="open-mark" aria-hidden="true">↗</span></span><span class="caption"><strong>{esc(w["title"])}</strong></span><span class="card-category {"collection-caption" if w.get("collection") else ""}">{esc(caption)}</span></a>'
meta={
 'press':('Press & Interviews — sima omarkulova','Selected media coverage of sima omarkulova, Salem, Almaty!, Meet Batyr and TARTPA in Tengrinews, Manshuq, Vremya and The Village Kazakhstan.'),
 'works':('Works — sima omarkulova','Explore paintings, felt works and the drawing collection Muha and his dog Praya by Sima (Symbat) Omarkulova, artist and writer from Almaty.'),
 'about':('sima omarkulova — Artist & Writer','Meet sima omarkulova (Symbat Omarkulova; Сима Омаркулова, Сымбат Омаркулова), an Almaty artist, writer and co-creator of TARTPA.'),
 'exhibitions':('Erikken · Staying Alive — sima omarkulova','Explore Erikken / Staying Alive, an exhibition by sima omarkulova at Tereze coffee, Almaty. Read the illustrated guide and discover paintings and felt works.'),
 'projects':('Projects — sima omarkulova','Cinema, workshops, film photography and shared creative projects by sima omarkulova.'),
 'books':('Books — sima omarkulova','Books written by sima omarkulova, and bilingual Kazakh and English stories from Tartpa.'),
 'contact':('Contact — sima omarkulova','Contact sima omarkulova about artworks, illustration, books and creative collaborations. Find her email and official social profile.')}
for name,(title,desc) in meta.items():
 p=dist/name/'index.html'; s=BeautifulSoup(p.read_text(),'html.parser')
 if name=='works':
  s.select_one('#works .gallery').clear(); s.select_one('#works .gallery').append(BeautifulSoup(''.join(map(card,works)),'html.parser'))
  if s.noscript:s.noscript.decompose()
  for intro in s.select('.artist-intro'):intro.decompose()
 if name=='about':
  identity=s.select_one('#artist-identity')
  if identity:identity.decompose()
 s.title.string=title;s.find('meta',attrs={'name':'description'})['content']=desc
 for el in s.select('link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"], meta[name="robots"]'):el.decompose()
 url=base+'/'+name
 graph=[person,site,{'@type':'ProfilePage' if name=='about' else 'CollectionPage' if name in ['works','projects','exhibitions','press'] else 'ContactPage','@id':url+'#page','url':url,'name':title,'description':desc,'inLanguage':'en','isPartOf':{'@id':site['@id']},'about':{'@id':person['@id']},**({'mainEntity':{'@id':person['@id']}} if name=='about' else {})}]
 if name=='works':graph.extend(schemawork(w) for w in works)
 if name in ['press','projects','about','books']:
  press=json.loads((root/'scripts/press.json').read_text())
  graph[0]={**person,'subjectOf':[{'@type':'Article','url':entry[3],'name':entry[2],'publisher':{'@type':'Organization','name':entry[0]}} for entry in press]}
 if name=='books':
  for title,year,coauthor,illustrator,citations in [('Знакомьтесь! Батыр','2022',None,'Aigerim Amanchiyeva',[press[1][3],press[2][3]]),('Сәлем, Алматы!','2023','Gulnar Nauryzbai','Katya Bolatova',[press[0][3]])]:
   graph.append({'@type':'Book','name':title,'datePublished':year,'url':base+'/books#books','author':[{'@id':person['@id']}]+([{'@type':'Person','name':coauthor}] if coauthor else []),'illustrator':{'@type':'Person','name':illustrator},'citation':citations})
  graph.extend([{'@type':'Book','name':'ою туралы хикая!','alternateName':'Oyu who lost itself','url':'https://tartpa.kz/tproduct/489428884-712981634164-oyu-turali-hikaya','inLanguage':['kk','en'],'description':'A bilingual Kazakh and English story about little Oyu, who lives with a sheep and, when the sheep is gone, starts looking for a new home. An existential quest for both children and adults.'},{'@type':'Book','name':'аяз апа ертегі <3','alternateName':'The story of Ayaz Apa','url':'https://tartpa.kz/tproduct/489428884-510847043724-ayaz-apa-erteg-lt3','inLanguage':['kk','en'],'description':'A new edition of Tartpa’s first children’s story, originally made in 2021. Published in Kazakh and English. Tells the story of Ayaz Apa, who finds out that Ata lied to the kids, saying he made the presents, while the truth is that it was completely her work.'}])

 tags=f'<link rel="canonical" href="{url}"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:site_name" content="sima omarkulova"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:image" content="{base}/images/wall/4337.webp"><meta property="og:image:alt" content="It was never Coca-Cola by sima omarkulova"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False)}</script>'
 s.head.append(BeautifulSoup(tags,'html.parser'));p.write_text(str(s))
# Homepage duplicates the works gallery; canonical consolidates it with /works.
(dist/'index.html').write_text((dist/'works/index.html').read_text())
template=BeautifulSoup((dist/'works/index.html').read_text(),'html.parser')
for w in works:
 s=BeautifulSoup(str(template),'html.parser');s.main.clear();s.dialog.decompose()
 title=w['title']+' — sima omarkulova';url=base+'/works/'+w['id'];desc=schemawork(w)['description']+' by sima omarkulova.'
 s.title.string=title;s.find('meta',attrs={'name':'description'})['content']=desc;s.find('link',rel='canonical')['href']=url
 for prop,val in [('og:title',title),('og:description',desc),('og:url',url),('og:image',base+'/images/wall/'+w['id']+'.webp'),('og:image:alt',title)]:s.find('meta',property=prop)['content']=val
 s.find('script',type='application/ld+json').string=json.dumps({'@context':'https://schema.org','@graph':[person,site,schemawork(w),{'@type':'WebPage','url':url,'name':title,'mainEntity':{'@id':schemawork(w)['@id']},'isPartOf':{'@id':site['@id']}}]},ensure_ascii=False)
 details=''.join(f'<p>{esc(' · '.join(filter(None,[w[k],price(w)])) if k=='size' else w[k])}</p>' for k in ['medium','size','year','collection','description'] if w.get(k))
 s.main.append(BeautifulSoup(f'<article class="portfolio-section"><a class="text-link" href="/works">← All works</a><div class="section-columns"><div><img style="width:100%;height:auto" src="/images/wall/{w["id"]}.webp" alt="{esc(title)}" width="600" height="800">'+f'</div><div><p class="eyebrow">WORK {w["number"]} · {labels[w["category"]]}</p><h1 class="artwork-title">{esc(w["title"])}</h1><p>by <a class="inline-link" href="/about">sima omarkulova</a></p>{details}<a class="text-link" href="/contact">Enquire about this work ↗</a></div></div></article>','html.parser'))
 p=dist/'works'/w['id'];p.mkdir(exist_ok=True);(p/'index.html').write_text(str(s))
urls=[base+'/'+n for n in meta]+[base+'/works/'+w['id'] for w in works]
(dist/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+u+'</loc></url>' for u in urls)+'</urlset>')
(dist/'robots.txt').write_text('User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n')
llms='# sima omarkulova\n\n> Official portfolio of sima omarkulova (full name: Symbat Omarkulova), artist and writer from Almaty, Kazakhstan. Russian names: Сима Омаркулова and Сымбат Омаркулова. Also known online as cimamatography.\n\nShe works with painting, felt, illustration, children’s books and cinema-themed projects, and co-runs TARTPA.\n\n## Portfolio\n'+''.join(f'- [{t}]({base}/{n}): {d}\n' for n,(t,d) in meta.items())+'\n## Artworks\n'+''.join(f'- [{w["title"]}]({base}/works/{w["id"]}): {schemawork(w)["description"]}\n' for w in works)+'\n## Source material\n- [Exhibition brochure]('+base+'/documents/erikken-brochure.pdf): original illustrated exhibition guide.\n- [Original portfolio](https://radiocimamatography.tilda.ws/): earlier artist portfolio.\n- [Instagram](https://www.instagram.com/cimamatography/): artist’s social profile.\n\nArtwork numbers are portfolio references, not titles when a title has not been supplied. The exhibition guide lists 16 September – 25 October without a year; no year is inferred.\n'
(dist/'llms.txt').write_text(llms)
full=llms+'\n## Portfolio text\n'
for name in ['about','books','projects','exhibitions','contact','press']:
 s=BeautifulSoup((dist/name/'index.html').read_text(),'html.parser');full+='\n### '+name.title()+'\nSource: '+base+'/'+name+'\n\n'+s.main.get_text(' ',strip=True)+'\n'
(dist/'llms-full.txt').write_text(full)
print(f'Generated metadata, {len(works)} artwork pages, sitemap and LLM reference files.')

subprocess.run([__import__("sys").executable,str(root/"scripts/prepare-home.py")],check=True)
