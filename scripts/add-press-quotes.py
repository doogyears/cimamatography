from pathlib import Path
from bs4 import BeautifulSoup
import json
press=json.loads(Path('scripts/press.json').read_text())
quotes=[
 {'index':0,'text':'a true declaration of love for Almaty','credit':'Tengrinews · 21 April 2023','context':'On Salem, Almaty!'},
 {'index':2,'text':'write simply and clearly about the artist’s childhood','credit':'Yulia Zeng, Время · 15 August 2022','context':'On sima omarkulova’s writing in Meet Batyr'},
 {'index':3,'text':'minimalism, humour and references to national ornament','credit':'Aizere Malaisarova, Village Kazakhstan · 11 October 2021','context':'On the printed works presented by TARTPA'}
]
def fragment(q):
 s=BeautifulSoup('','html.parser');f=s.new_tag('figure',attrs={'class':'press-quote'});label=s.new_tag('p',attrs={'class':'quote-context'});label.string=q['context'];f.append(label)
 b=s.new_tag('blockquote',cite=press[q['index']][3]);p=s.new_tag('p');p.string='“…'+q['text']+'…”';b.append(p);f.append(b)
 c=s.new_tag('figcaption');a=s.new_tag('a',href=press[q['index']][3],target='_blank',rel='noopener');a.string=q['credit']+' ↗';c.append(a);c.append(s.new_tag('br'));c.append('Excerpt translated from Russian.');f.append(c);return f
for name in ['press','projects','about']:
 p=Path('dist')/name/'index.html';s=BeautifulSoup(p.read_text(),'html.parser')
 for old in s.select('.press-quote'):old.decompose()
 if name=='press':
  articles=s.select('.project-grid > article')
  for q in quotes:articles[q['index']].select_one('.text-link').insert_before(fragment(q))
 elif name=='projects':
  headings=s.select('#books .book-credits h4')
  for h,q in zip(headings,[quotes[1],quotes[0]]):h.find_next_sibling('p').insert_after(fragment(q))
 else:s.select_one('#about > .text-link').insert_before(fragment(quotes[2]))
 p.write_text(str(s))
print('Added three sourced excerpts to Press, Books and About.')
