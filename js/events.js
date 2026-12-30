const el = id => document.getElementById(id)
let current = 0
function selectCup(i){
  current = (i + cups.length) % cups.length
  document.dispatchEvent(new CustomEvent('cupchange',{detail:cups[current]}))
}
function observe(render){
  document.addEventListener('cupchange',event=>render(event.detail))
}
