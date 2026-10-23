if(location.pathname==='/'&&['#about','#paintings'].includes(location.hash))location.replace('/about'+location.hash);
if(location.pathname.replace(/\/$/,'')==='/projects'&&['#illustrations','#paintings'].includes(location.hash))location.replace(location.hash==='#illustrations'?'/works#illustrations':'/about#paintings');
const formatWorkPrice=work=>work.priceUSD ? `$${work.priceUSD.toLocaleString('en-US')} USD${work.sold?` · sold${work.soldTo?' to '+work.soldTo:''}`:''}` : '';
const wallPath=id=>`/images/wall/${id}.webp`;

const labels={painting:'Painting',textile:'Felt',drawing:'Drawing'};
const gallery=document.querySelector('#works .gallery'),dialog=document.querySelector('dialog');
let filter=location.hash==='#illustrations'?'illustration':'all',current,opener;
const imagePath=id=>`/images/DSCF${id}.webp`;
const pageTitle=document.title;
const count=document.querySelector('.filters sup');if(count)count.textContent=works.length+document.querySelectorAll('#illustrations img').length;
function render(){if(!gallery)return;const illustrations=document.querySelector('#illustrations');if(illustrations)illustrations.hidden=filter!=='all'&&filter!=='illustration';gallery.hidden=filter==='illustration';gallery.replaceChildren();works.filter(w=>filter==='all'||w.category===filter).forEach(w=>{const card=document.createElement('a');card.href=`/works/${w.id}`;card.className='card';card.setAttribute('aria-label',`Open ${w.title}, ${labels[w.category]}`);card.innerHTML=`<span class="image-wrap"><img src="${wallPath(w.id)}" alt="${w.title} — sima omarkulova" loading="lazy" width="600" height="800"><span class="open-mark" aria-hidden="true">↗</span></span><span class="caption"><strong>${w.title}</strong></span><span class="card-category ${w.collection?'collection-caption':''}">${[w.medium||labels[w.category],w.collection,w.size,formatWorkPrice(w)].filter(Boolean).join(" · ")}</span>`;card.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();opener=card;location.hash=`work-${w.id}`};gallery.append(card)})}
document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});render()});
function show(id){if(!dialog)return;const work=works.find(w=>w.id===id);if(!work)return;current=work;document.querySelector('#detail-title').textContent=work.title;document.querySelector('.detail-category').textContent=[labels[work.category],work.collection].filter(Boolean).join(" · ");document.querySelector('.detail-reference').textContent='sima omarkulova';document.querySelector('.detail-count').textContent=`${works.indexOf(work)+1} / ${works.length}`;document.querySelector('.detail-info').replaceChildren();[work.description,work.medium,[work.size,formatWorkPrice(work)].filter(Boolean).join(" · "),work.year].filter(Boolean).forEach(text=>{const p=document.createElement('p');p.textContent=text;document.querySelector('.detail-info').append(p)});document.title=work.title+' — sima omarkulova';const thumbs=document.querySelector('.thumbnails');thumbs.replaceChildren();function selectImage(photo){const main=document.querySelector('.main-image');main.src=photo.src;document.querySelector(".photo-caption").textContent='';main.alt=`${labels[work.category]} sima omarkulova, work ${work.number}`;thumbs.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.src===photo.src))}const wallPhotos=[work.id].map((id,i)=>({src:wallPath(id),label:'Wall view'}));
const photos=wallPhotos;
photos.forEach(photo=>{const b=document.createElement('button');b.dataset.src=photo.src;b.setAttribute('aria-label',photo.label);b.title=photo.label;b.innerHTML=`<img src="${photo.src}" alt="">`;b.onclick=()=>selectImage(photo);thumbs.append(b)});thumbs.hidden=photos.length<2;selectImage(photos[0]);if(!dialog.open){dialog.showModal();document.body.classList.add('locked')}dialog.scrollTop=0}
function close(){if(dialog.open)dialog.close();document.body.classList.remove('locked');document.title=pageTitle;if(location.hash.startsWith('#work-'))history.replaceState(null,'',location.pathname+location.search);opener?.focus()}
if(dialog){document.querySelector('.close').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close()});}
function move(direction){const index=works.indexOf(current);location.hash=`work-${works[(index+direction+works.length)%works.length].id}`}
if(dialog){document.querySelector('.previous').onclick=()=>move(-1);document.querySelector('.next').onclick=()=>move(1);}
function sync(){const match=location.hash.match(/^#work-(\d+)$/);if(match)show(match[1]);else if(dialog?.open)close()}
addEventListener('hashchange',sync);render();sync();
if(filter==='illustration')document.querySelector('[data-filter=illustration]')?.click();

const exhibitionGallery=document.querySelector('.exhibition-gallery');
if(exhibitionGallery){works.filter(work=>Object.hasOwn(catalogue,work.id)).forEach(work=>{const card=document.createElement('button');card.className='card';card.innerHTML=`<span class="image-wrap"><img src="${wallPath(work.id)}" alt="${work.title}" loading="lazy" width="600" height="800"></span><span class="caption"><strong>${work.title}</strong></span>`;card.onclick=()=>{opener=card;location.hash=`work-${work.id}`};exhibitionGallery.append(card)});
document.querySelector('.exhibition-toggle').onclick=function(){this.setAttribute('aria-expanded','true');exhibitionGallery.hidden=false;exhibitionGallery.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})};

}

// Keep the full archive readable without JavaScript; enhance its links into filters.
const projectSections = document.querySelector('.project-jumps');
if (projectSections) {
 const panels = [...document.querySelectorAll('.project-grid > article')];
 const choices = [{id:'all',label:'All'}, ...[...projectSections.querySelectorAll('a')].map(a=>({id:a.hash.slice(1),label:a.textContent}))];
 projectSections.replaceChildren();
 function selectProject(id, updateUrl=false) {
  if (!choices.some(choice=>choice.id===id)) id='all';
  panels.forEach(panel=>{panel.hidden=id!=='all'&&panel.id!==id});
  projectSections.querySelectorAll('button').forEach(button=>{
   const selected=button.dataset.project===id;
   button.setAttribute('aria-pressed',String(selected));
   button.classList.toggle('active',selected);
  });
  if(updateUrl) history.replaceState(null,'',location.pathname+location.search+(id==='all'?'':'#'+id));
 }
 choices.forEach(choice=>{
  const button=document.createElement('button');button.type='button';button.dataset.project=choice.id;button.textContent=choice.label;
  button.onclick=()=>selectProject(choice.id,true);projectSections.append(button);
 });
 selectProject(location.hash.slice(1));
 addEventListener('hashchange',()=>selectProject(location.hash.slice(1)));
 addEventListener('popstate',()=>selectProject(location.hash.slice(1)));
}

const previewLinks=[...document.querySelectorAll('.project-images a')];
if(previewLinks.length){
 const preview=document.createElement('dialog');preview.className='image-preview';preview.setAttribute('aria-label','Image preview');
 const closePreview=document.createElement('button');closePreview.type='button';closePreview.className='preview-close';closePreview.setAttribute('aria-label','Close image preview');closePreview.textContent='×';
 const photo=document.createElement('img');photo.className='preview-photo';
 const prev=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');
 prev.type=next.type='button';prev.className='preview-arrow preview-prev';next.className='preview-arrow preview-next';prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Previous image');next.setAttribute('aria-label','Next image');counter.className='preview-counter';counter.setAttribute('aria-live','polite');
 const previewFigure=document.createElement('figure');previewFigure.className='preview-figure';const previewCaption=document.createElement('figcaption');previewCaption.className='preview-caption';previewFigure.append(photo,previewCaption);preview.append(closePreview,prev,previewFigure,next,counter);document.body.append(preview);
 let previewOpener,group=[],index=0;
 function showPreview(i){index=(i+group.length)%group.length;const link=group[index];photo.src=link.href;photo.alt=link.querySelector('img')?.alt||'Portfolio image';const caption=link.closest('figure')?.querySelector('figcaption');previewCaption.replaceChildren();if(caption)previewCaption.append(...[...caption.childNodes].map(node=>node.cloneNode(true)));previewCaption.hidden=!caption?.textContent.trim();prev.hidden=next.hidden=counter.hidden=group.length<2;counter.textContent=`${index+1} / ${group.length}`}
 function dismissPreview(){preview.close();document.body.classList.remove('locked');previewOpener?.focus()}
 closePreview.onclick=dismissPreview;prev.onclick=()=>showPreview(index-1);next.onclick=()=>showPreview(index+1);
 preview.addEventListener('cancel',event=>{event.preventDefault();dismissPreview()});
 preview.addEventListener('keydown',event=>{if(group.length>1&&(event.key==='ArrowLeft'||event.key==='ArrowRight')){event.preventDefault();showPreview(index+(event.key==='ArrowLeft'?-1:1))}});
 preview.addEventListener('click',event=>{if(event.target===preview){const r=preview.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismissPreview()}});
 previewLinks.forEach(link=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();previewOpener=link;const section=link.closest('.book-card')||link.closest('article')||link.closest('.project-images');group=[...section.querySelectorAll('.project-images a')];if(!group.length)group=[...section.querySelectorAll('a')];showPreview(group.indexOf(link));preview.showModal();document.body.classList.add('locked');closePreview.focus();
 }));
}

 document.querySelectorAll('.book-carousel').forEach(carousel=>{
 const slides=[...carousel.querySelectorAll('figure')];let position=0;
 if(slides.length<2)return;
 carousel.setAttribute('role','region');carousel.setAttribute('aria-label','Book photos');carousel.setAttribute('aria-roledescription','carousel');
 const controls=document.createElement('div');controls.className='book-carousel-controls';
 const previous=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span');
 previous.type=next.type='button';previous.textContent='←';next.textContent='→';previous.setAttribute('aria-label','Previous book photo');next.setAttribute('aria-label','Next book photo');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
 controls.append(previous,status,next);carousel.append(controls);
 function display(index){position=(index+slides.length)%slides.length;slides.forEach((slide,i)=>{slide.hidden=i!==position});status.textContent=`${position+1} / ${slides.length}`}
 previous.onclick=()=>display(position-1);next.onclick=()=>display(position+1);
 carousel.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();display(position+(event.key==='ArrowLeft'?-1:1))}});
 display(0);
 });

// Show close-button focus only after keyboard navigation, not when opening a photo.
addEventListener('keydown',event=>{if(event.key==='Tab')document.querySelectorAll('.preview-close,.artwork-preview .close').forEach(button=>button.classList.add('keyboard-focus'))});
addEventListener('pointerdown',()=>document.querySelectorAll('.preview-close,.artwork-preview .close').forEach(button=>button.classList.remove('keyboard-focus')));

if(dialog?.classList.contains('artwork-preview')){
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}});
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()}});
}

// The native disclosure stays usable without JavaScript; Escape restores focus.
const siteMenu=document.querySelector('.site-menu');
if(siteMenu){
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&siteMenu.open){siteMenu.open=false;siteMenu.querySelector('summary').focus()}});
 siteMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{siteMenu.open=false}));
 siteMenu.addEventListener('toggle',()=>{siteMenu.querySelector('summary').setAttribute('aria-label',siteMenu.open?'Close navigation':'Open navigation');document.querySelector('main').inert=siteMenu.open;if(document.querySelector('footer'))document.querySelector('footer').inert=siteMenu.open});
}

const heroSlides=[...document.querySelectorAll('.hero-slide')];
if(heroSlides.length>1){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let slideIndex=0,paused=motion.matches,timer,busy=false;
 function updateSlideshow(){clearInterval(timer);if(!paused&&!document.hidden&&!siteMenu?.open)timer=setInterval(advanceSlide,3000)}
 async function advanceSlide(){
  if(busy)return;busy=true;
  const nextIndex=(slideIndex+1)%heroSlides.length,next=heroSlides[nextIndex];
  try{
   if(next.dataset.src){next.srcset=next.dataset.srcset;next.src=next.dataset.src;delete next.dataset.src;}
   await next.decode();
   if(paused||document.hidden||siteMenu?.open)return;
   heroSlides[slideIndex].classList.remove('is-active');heroSlides[slideIndex].setAttribute('aria-hidden','true');
   next.classList.add('is-active');next.setAttribute('aria-hidden','false');slideIndex=nextIndex;
  }catch(error){/* Keep the current photograph if the next image cannot load. */}finally{busy=false}
 }
 document.addEventListener('visibilitychange',updateSlideshow);
 siteMenu?.addEventListener('toggle',updateSlideshow);
 motion.addEventListener('change',()=>{paused=motion.matches;updateSlideshow()});
 updateSlideshow();
}

// Non-book project galleries remain one swipeable row, with the same image previews.
document.querySelectorAll('.project-grid > article:not(#books) > .project-images').forEach((strip,index)=>{
 if(strip.querySelectorAll('figure').length<2)return;
 strip.classList.add('project-carousel');strip.id=`project-carousel-${index}`;
 const title=strip.closest('article').querySelector('h3')?.textContent||'Project';
 strip.setAttribute('role','region');strip.setAttribute('aria-label',`${title} photos`);strip.tabIndex=0;
 const controls=document.createElement('div');controls.className='project-carousel-controls';
 const slides=[...strip.querySelectorAll('figure')];let stops=[];
 function updateDots(){let nearest=0;stops.forEach((x,i)=>{if(Math.abs(x-strip.scrollLeft)<Math.abs(stops[nearest]-strip.scrollLeft))nearest=i});[...controls.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===nearest)))}
 function buildDots(){
  if(!strip.clientWidth)return;
  const step=slides[0].getBoundingClientRect().width+parseFloat(getComputedStyle(strip).gap),max=strip.scrollWidth-strip.clientWidth;
  stops=[0];for(let x=step;x<max-1;x+=step)stops.push(x);if(max>1)stops.push(max);
  controls.replaceChildren();controls.hidden=max<=1;
  stops.forEach((x,i)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',`${title}: photo group ${i+1}`);dot.setAttribute('aria-controls',strip.id);dot.onclick=()=>strip.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});controls.append(dot)});updateDots();
 }
 strip.addEventListener('scroll',updateDots,{passive:true});
 strip.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();const direction=event.key==='ArrowLeft'?-1:1;strip.scrollBy({left:direction*slides[0].getBoundingClientRect().width,behavior:'smooth'})}});
 strip.after(controls);new ResizeObserver(buildDots).observe(strip);buildDots();
});

const aboutPhoto=document.querySelector('.about-portrait img'),aboutCopy=document.querySelector('.about-copy');
if(aboutPhoto&&aboutCopy){
 let fittingFrame;
 const fitBiography=()=>{
  cancelAnimationFrame(fittingFrame);fittingFrame=requestAnimationFrame(()=>{
   aboutCopy.style.removeProperty('height');aboutCopy.style.removeProperty('--bio-scale');
   if(innerWidth<=760)return;
   const height=aboutPhoto.getBoundingClientRect().height;if(!height)return;
   let scale=1;aboutCopy.style.height=`${height}px`;
   while(aboutCopy.scrollHeight>height+1&&scale>.7){scale-=.02;aboutCopy.style.setProperty('--bio-scale',scale.toFixed(2))}
   if(aboutCopy.scrollHeight>height+1)aboutCopy.style.height='auto';
  });
 };
 new ResizeObserver(fitBiography).observe(aboutPhoto);aboutPhoto.addEventListener('load',fitBiography);addEventListener('resize',fitBiography);fitBiography();
}
