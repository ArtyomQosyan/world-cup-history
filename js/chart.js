const bars=d3.select('#chart').selectAll('button').data(cups).join('button')
  .on('click',(_,c)=>selectCup(cups.indexOf(c)))
bars.append('i')
bars.append('span').text(c=>c.year)
function draw(c){
  const menu=el('metric'),key=menu.value
  const height=d3.scaleLinear().domain([0,d3.max(cups,x=>x[key])]).range([0,175])
  const label=x=>x.year+' · '+menu.selectedOptions[0].text+' — '+x[key].toLocaleString('en-US')
  el('value').textContent=label(c)
  bars.attr('title',label).attr('aria-label',label).attr('aria-pressed',x=>x===c)
  bars.select('i').style('height',x=>height(x[key])+'px')
  centerItem(bars.nodes()[current])
}
observe(draw)
el('metric').onchange=()=>draw(cups[current])
