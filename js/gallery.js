el('prev').onclick=()=>selectCup(current-1)
el('next').onclick=()=>selectCup(current+1)
el('credit').href=cups[cups.length-1].photo
observe(c=>{
  const image=el('photo')
  image.src='assets/'+c.year+'.jpg'
  image.alt=c.caption
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    image.animate([{opacity:.35,transform:'scale(1.03)'},{opacity:1,transform:'scale(1)'}],420)
  el('source').href=c.photo
  el('source').textContent=c.caption+' ↗'
  el('where').textContent=c.host+'  /  '+c.city
  for(const key of ['year','story','score']) el(key).textContent=c[key]
  el('count').textContent=(current+1)+' / '+cups.length
})
