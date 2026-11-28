// V48 — collected illustrated moments, once per journey.
const memoryBag=$('memoryBag'),memoryDialog=$('memoryDialog'),memoryGallery=$('memoryGallery'),memoryBack=$('memoryBack'),memoryToast=$('memoryToast');
const memoryItems=new Map();let memoryTimer;
function memoryReset(){memoryItems.clear();$('memoryCount').textContent='0';clearTimeout(memoryTimer);memoryToast.classList.remove('visible');document.querySelectorAll('.memory-flight').forEach(x=>x.remove());if(memoryDialog.open)memoryDialog.close();}
function memoryCollect(st){
 if(st.type!=='question'&&st.type!=='districtQuestion')return;
 const chapter=st.type==='question'?chapters[st.i]:null;
 const title=chapter?chapter.title:districts[st.code].title;
 const paths=title==='ทางแยกห้าสาย';
 const stage=title==='ชวนขึ้นเวที';
 const restored=scene.classList.contains('city-restored');
 const selected=chapter&&title==='ของติดตัว'?answers[st.i]:null;
 const src=selected?'assets/choice-'+selected.toLowerCase()+'.png':paths?'assets/five-paths-color.png':stage?'assets/stage-scene.png':restored?'assets/city-color.png':null;
 if(!src)return;
 const key=selected?'chosen-item':src;
 const item={title:selected?chapter.choices.find(([code])=>code===selected)[1]:(paths||stage)?title:'เมืองที่กลับมามีสีสัน',src,number:memoryItems.size+1,kind:selected?'item':'scene'};
 if(memoryItems.has(key)&&(!selected||memoryItems.get(key).src===src))return;
 memoryItems.set(key,item);$('memoryCount').textContent=memoryItems.size;
 memoryToast.textContent='✦ เก็บแล้ว: '+item.title;memoryToast.classList.add('visible');clearTimeout(memoryTimer);memoryTimer=setTimeout(()=>memoryToast.classList.remove('visible'),2300);
 if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const flight=document.createElement('img');flight.src=src;flight.className='memory-flight'+(selected?' memory-item-flight':'');flight.alt='';document.body.append(flight);
 const r=memoryBag.getBoundingClientRect();const x=r.left+r.width/2-innerWidth/2,y=r.top+r.height/2-innerHeight/2;
 const anim=flight.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.18},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.12) rotate(12deg)`,opacity:1}],{duration:1050,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});anim.onfinish=()=>{flight.remove();memoryBag.classList.remove('memory-pop');void memoryBag.offsetWidth;memoryBag.classList.add('memory-pop')};anim.oncancel=()=>flight.remove();return anim.finished.catch(()=>{});
}
function memoryList(){memoryBack.hidden=true;memoryGallery.className='memory-sections';memoryGallery.replaceChildren();$('memorySummary').textContent=memoryItems.size+' สิ่งที่สะสมแล้ว';if(!memoryItems.size){memoryGallery.textContent='ยังไม่มีสิ่งของสะสม ลองออกเดินทางต่อดูนะ!';return;}for(const [kind,title] of [['scene','ภาพที่สะสม'],['item','ของวิเศษที่เลือก']]){const items=[...memoryItems.values()].filter(x=>x.kind===kind);if(!items.length)continue;const h=document.createElement('h3');h.textContent=title;const grid=document.createElement('div');grid.className='memory-grid';memoryGallery.append(h,grid);for(const item of items){const b=document.createElement('button');b.type='button';b.className='memory-card'+(kind==='item'?' memory-item-card':'');const img=document.createElement('img');img.src=item.src;img.alt='';const label=document.createElement('span');label.textContent=item.title;b.append(img,label);b.onclick=()=>memoryDetail(item);grid.append(b)}}}
function memoryDetail(item){memoryGallery.className='memory-detail';memoryGallery.replaceChildren();const img=document.createElement('img');img.src=item.src;img.alt=item.title;if(item.kind==='item')img.className='memory-choice';const h=document.createElement('h3');h.textContent=item.title;memoryGallery.append(img,h);memoryBack.hidden=false;}
memoryBag.onclick=()=>{memoryList();memoryDialog.showModal()};$('memoryClose').onclick=()=>memoryDialog.close();memoryBack.onclick=memoryList;memoryDialog.addEventListener('click',e=>{if(e.target===memoryDialog)memoryDialog.close()});memoryDialog.addEventListener('close',()=>memoryBag.focus());document.addEventListener('imagine:scene',e=>{memoryBag.hidden=e.detail==='cover'});
