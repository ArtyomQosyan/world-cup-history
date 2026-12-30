const map=L.map('map',{scrollWheelZoom:false,minZoom:1,maxZoom:19,zoomSnap:.25}).setView([20,0],2)
const backup=L.geoJSON(world,{interactive:false,pane:'tilePane',style:{color:'#64897a',weight:.6,fillColor:'#315d50',fillOpacity:1},attribution:'Natural Earth'})
const streets=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  maxZoom:19,
  attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
})
const notice=el('retry')
function fallback(){
  if(map.hasLayer(streets)) map.removeLayer(streets)
  map.setMaxZoom(6)
  backup.addTo(map)
  notice.hidden=false
}
function loadMap(){
  notice.hidden=true
  map.removeLayer(backup)
  map.setMaxZoom(19)
  streets.addTo(map)
}
streets.on('tileerror',fallback)
notice.onclick=()=>{loadMap(); selectCup(current)}
window.addEventListener('offline',fallback)
window.addEventListener('online',loadMap)

const markers=[]
for(const group of d3.group(cups,c=>c.pos.join(',')).values()){
  const c=group[0]
  const marker=L.circleMarker(c.pos,{radius:7,weight:2,color:'#102822',fillOpacity:1}).addTo(map)
  const popup=document.createElement('div')
  popup.innerHTML='<b>'+c.city+' · '+c.venue+'</b><br>'
  for(const cup of group){
    const btn=document.createElement('button')
    btn.textContent=cup.year+' · '+cup.score
    btn.onclick=()=>selectCup(cups.indexOf(cup))
    popup.append(btn)
  }
  marker.bindPopup(popup,{autoPan:false}).on('click',()=>selectCup(cups.indexOf(c)))
  markers.push({marker,group})
}
function overview(){
  map.closePopup()
  map.fitBounds(cups.map(c=>c.pos),{padding:[18,18],animate:false})
}
el('reset').onclick=overview
observe(c=>{
  el('venue').textContent=c.year+' · '+c.city+' / '+c.venue+' — '+c.score
  markers.forEach(({marker,group})=>marker.setStyle({fillColor:group.includes(c)?'#ffca56':'#e4efe8'}))
  const active=markers.find(m=>m.group.includes(c)).marker
  map.setView(c.pos,map.hasLayer(streets)?16:5,{animate:false})
  active.bringToFront().openPopup()
})
