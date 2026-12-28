const el = id => document.getElementById(id);
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
let selected = 1, maskMode = false, switchTimer = null;

function applySampleState(index, mask) {
  const {kind, seed, box} = samples[index];
  const [x, y, w, h] = box;
  const img = el('sample');
  img.src = 'samples/' + kind + (mask ? '-masks.png' : '-images.png');
  img.alt = 'Synthetic ' + kind + (mask ? ' pixel mask' : ' on brushed steel');
  el('box').hidden = mask;
  Object.assign(
    el('box').style,
    Object.fromEntries(
      ['left', 'top', 'width', 'height'].map((key, i) => [
        key,
        (i === 1 ? (box[i] / 256 - 0.5) * 142 + 50 : i === 3 ? (box[i] / 256) * 142 : box[i] / 2.56) + '%'
      ])
    )
  );
  el('tag').textContent = kind;
  el('counter').textContent = '0' + (index + 1) + ' / 0' + samples.length;
  el('coordinates').textContent = kind + '   /   seed ' + seed + '   /   x ' + x + '   y ' + y + '   /   ' + w + ' × ' + h + ' px';
  el('mask').setAttribute('aria-pressed', String(mask));
  el('image').setAttribute('aria-pressed', String(!mask));
  Array.from(el('options').children).forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
  });
}

function select(index, mask = maskMode, immediate = false) {
  const nextIndex = (index + samples.length) % samples.length;
  const unchanged = !immediate && nextIndex === selected && mask === maskMode;
  selected = nextIndex;
  maskMode = mask;

  if (switchTimer) {
    clearTimeout(switchTimer);
    switchTimer = null;
  }

  const stage = document.querySelector('.stage');
  if (immediate || unchanged || (reducedMotion && reducedMotion.matches) || !stage) {
    if (stage) stage.classList.remove('is-switching');
    applySampleState(selected, maskMode);
    return;
  }

  stage.classList.add('is-switching');
  switchTimer = setTimeout(() => {
    applySampleState(selected, maskMode);
    requestAnimationFrame(() => stage.classList.remove('is-switching'));
    switchTimer = null;
  }, 110);
}

samples.forEach(({kind}, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', kind);
  button.style.backgroundImage = 'url(samples/' + kind + '-images.png)';
  button.onclick = () => select(i);
  el('options').append(button);
});

el('back').onclick = () => select(selected - 1);
el('next').onclick = () => select(selected + 1);
el('mask').onclick = () => select(selected, true);
el('image').onclick = () => select(selected, false);
el('viewer').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') select(selected - 1);
  if (e.key === 'ArrowRight') select(selected + 1);
});

select(selected, maskMode, true);
