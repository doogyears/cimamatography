const works=[
 ['4354','painting',['4328']],['4353','painting',['4329']],['4334','painting',['4330','4331']],['4337','painting',[]],['4339','painting',['4342']],['4343','painting',[]],['4345','painting',['4346']],['4347','painting',['4349']],['4350','painting',[]],['4351','painting',[]],['4352','painting',[]],['4355','textile',[]],['4356','textile',[]],['4358','textile',[]],['4360','textile',[]],['4361','textile',[]],['4364','drawing',['4363']],['4365','drawing',[]],['4366','drawing',[]],['4367','drawing',[]],['4368','drawing',[]],['4369','drawing',[]],['4370','drawing',[]],['4371','drawing',[]]
].map(([id,category,extras],i)=>({id,category,images:[id,...extras],number:String(i+1).padStart(2,'0')}));

const catalogue={
 '4334':{title:'joy is free',medium:'Acrylic on canvas',size:'100 × 60 cm',year:'2025'},
 '4345':{title:'don’t smile, it’s a serious world',medium:'Acrylic on canvas',size:'15 × 15 cm',year:'2026'},
 '4347':{title:'now smile',medium:'Acrylic on canvas',size:'15 × 15 cm',year:'2026'},
 '4343':{title:'loves me, you, him, her, them',medium:'Acrylic on canvas',size:'45 × 55 cm',year:'2026'},
 '4337':{title:'It was never Coca-Cola',medium:'Acrylic on canvas',size:'70 × 45 cm',year:'2026'},
 '4353':{title:'Pick me, pick me',medium:'Acrylic on canvas',size:'80 × 60 cm',year:'2026'},
 '4339':{title:'Apke chai',medium:'Acrylic on canvas',size:'60 × 60 cm',year:'2026'},
 '4350':{title:'Tears for aral sea',medium:'Acrylic on canvas',size:'20 × 20 cm'},
 '4358':{title:'Tears on felt',medium:'Felt',size:'27 × 25 cm'},
 '4355':{title:'Sisterhood',medium:'Felt',size:'25 × 25 cm'},
 '4356':{title:'on being alone - 1',medium:'Felt',size:'27 × 27 cm'},
 '4360':{title:'on being alone - 2',medium:'Felt',size:'27 × 27 cm'}
};
works.forEach(w=>Object.assign(w,{title:`Work ${w.number}`},catalogue[w.id]||{}));

const namedWorks={
 '01':'Close your eyes and listen to the soundtrak of your life',
 '10':'Arbuz 200 tg','11':'Muha and his dog Praya',
 '17':'Preparing for a walk','18':'Walking in the park','19':'Collecting the poop','20':'Praying','21':'Playing the ball','22':'Enjoying the sunset','23':'Gratitude','24':'Sleeping'
};
works.forEach(work=>{if(namedWorks[work.number])work.title=namedWorks[work.number];if(work.category==='drawing')work.collection='Muha and his dog Praya'});
const additionalSpecs={'01':'20 × 30 cm','10':'30 × 20 cm','11':'15 × 15 cm'};
works.forEach(work=>{if(additionalSpecs[work.number])Object.assign(work,{medium:'Acrylic on canvas',size:additionalSpecs[work.number]})});

Object.assign(works.find(work=>work.id==='4361'),{title:'Dawn',medium:'Felt',size:'27 × 27 cm'});

works.filter(work=>work.category==='textile').forEach(work=>{work.size='27 × 27 cm'});

const sunsetIndex=works.findIndex(work=>work.id==='4369');
if(sunsetIndex!==-1)works.push(...works.splice(sunsetIndex,1));
const sleepingIndex=works.findIndex(work=>work.id==='4371');
if(sleepingIndex!==-1)works.push(...works.splice(sleepingIndex,1));

const feltOrder=['4356','4360','4355','4358','4361'];
const orderedFelt=works.filter(work=>work.category==='textile').sort((a,b)=>feltOrder.indexOf(a.id)-feltOrder.indexOf(b.id));
let feltPosition=0;
works.forEach((work,index)=>{if(work.category==='textile')works[index]=orderedFelt[feltPosition++]});

works.forEach(work=>{work.year='2026';if(work.category==='drawing')work.medium='Colored pencils on paper'});

const paintingPricesUSD={'4353':850,'4337':950,'4334':850,'4339':650,'4343':750,'4354':250,'4351':250,'4350':200,'4345':150,'4347':150,'4352':150};
works.filter(work=>work.category==='painting').forEach(work=>{work.priceUSD=paintingPricesUSD[work.id]});
const orderedPaintings=works.filter(work=>work.category==='painting').sort((a,b)=>b.priceUSD-a.priceUSD);
let paintingPosition=0;
works.forEach((work,index)=>{if(work.category==='painting')works[index]=orderedPaintings[paintingPosition++]});

const feltPricesUSD={'4356':225,'4360':225,'4355':250,'4358':250,'4361':250};
works.forEach(work=>{if(work.category==='textile')work.priceUSD=feltPricesUSD[work.id]});

works.find(work=>work.id==='4345').sold=true;

works.find(work=>work.id==='4345').soldTo='dani';

['4350','4352'].forEach(id=>works.find(work=>work.id===id).sold=true);
