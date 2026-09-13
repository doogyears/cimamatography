from pathlib import Path
from bs4 import BeautifulSoup
import json
items=json.loads(Path('scripts/portfolio-images.json').read_text())
s=BeautifulSoup(Path('dist/projects/index.html').read_text(),'html.parser')
groups=['illustrations','paintings','books','calendar','zine','cinema-club','cannes','workshops','dogs','film-photography']
def gallery(group,label):
 g=s.new_tag('div',attrs={'class':'project-images'})
 for item in items:
  if item['group']!=group:continue
  figure=s.new_tag('figure');a=s.new_tag('a',href=item['path'],target='_blank',rel='noopener');im=s.new_tag('img',src=item['path'],alt=item['caption'] or label+' — sima omarkulova',width=item['width'],height=item['height'],loading='lazy');a.append(im);figure.append(a)
  if item['caption']:
   caption=s.new_tag('figcaption');caption.string=item['caption'];figure.append(caption)
  g.append(figure)
 return g
for article,group in zip(s.select('.project-grid > article'),groups):
 for old in article.select('.project-images'):old.decompose()
 article['id']=group;article.append(gallery(group,article.h3.get_text(' ',strip=True)))
Path('dist/projects/index.html').write_text(str(s))
a=BeautifulSoup(Path('dist/about/index.html').read_text(),'html.parser')
for old in a.select('.project-images'):old.decompose()
a.select_one('#about .section-columns').append(gallery('about','From the artist’s original portfolio'))
Path('dist/about/index.html').write_text(str(a))
