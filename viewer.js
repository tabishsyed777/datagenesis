const el = id => document.getElementById(id);
let selected = 1, maskMode = false;
function select(index, mask = maskMode) {
  selected = (index + samples.length) % samples.length;
  maskMode = mask;
  const {kind, seed, box} = samples[selected];
  const [x,y,w,h] = box;
  el('sample').src = 'samples/' + kind + (mask ? '-masks.png' : '-images.png');
  el('sample').alt = 'Synthetic ' + kind + (mask ? ' pixel mask' : ' on brushed steel');
  el('box').hidden = mask;
  Object.assign(el('box').style, Object.fromEntries(['left','top','width','height'].map((key,i)=>[key,(i===1 ? (box[i]/256-.5)*142+50 : i===3 ? box[i]/256*142 : box[i]/2.56)+'%'])));
  el('tag').textContent = kind;
  el('counter').textContent = '0'+(selected+1)+' / 05';
  el('coordinates').textContent = kind+'   /   seed '+seed+'   /   x '+x+'   y '+y+'   /   '+w+' × '+h+' px';
  el('mask').setAttribute('aria-pressed',mask);
  el('image').setAttribute('aria-pressed',!mask);
  Array.from(el('options').children).forEach((button,i)=>button.setAttribute('aria-pressed',i===selected));
}
samples.forEach(({kind},i)=>{
  const button = document.createElement('button');
  button.setAttribute('aria-label',kind);
  button.style.backgroundImage='url(samples/'+kind+'-images.png)';
  button.onclick=()=>select(i);
  el('options').append(button);
});
el('back').onclick=()=>select(selected-1);
el('next').onclick=()=>select(selected+1);
el('mask').onclick=()=>select(selected,true);
el('image').onclick=()=>select(selected,false);
select(selected);
