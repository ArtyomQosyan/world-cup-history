const scale=d3.scaleLinear().domain([1930,2026]).range([0,100])
const years=cups.map((c,i)=>{
  const button=document.createElement('button')
  button.textContent=c.year
  button.title=c.host
  button.style.left=scale(c.year)+'%'
  button.onclick=()=>selectCup(i)
  el('axis').append(button)
  return button
})
function centerItem(item){
  const box=item.parentElement.parentElement
  box.scrollLeft=item.offsetLeft-box.clientWidth/2+item.parentElement.offsetLeft
}
observe(()=>{
  years.forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
  centerItem(years[current])
})
