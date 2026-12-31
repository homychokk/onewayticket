'use strict';
const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const captions = {
  home: ['Главное меню с поиском и фигурой «Узел»', $('#caption').textContent],
  cover: ['Обложка в главном меню и плеер внизу', 'Наведи курсор на обложку, чтобы поставить трек на паузу или переключить его. Перемотка остаётся в нижнем плеере.'],
  lyrics: ['Обложка и три строки текста с выделенной текущей строкой', '«Живой текст» ещё в разработке, возможны ошибки. Нажми значок текста на обложке. Если строки не совпадают с музыкой, подстрой их в меню «⋯».'],
  prefs: ['Настройки в чёрной теме «Моно» с фигурой «Сфера» и выбором фона', 'Нажми на вариант фона в строке «Фон» и вернись в «Главное меню», чтобы увидеть результат.'],
  liked: ['Пронумерованные обложки треков из лайков', 'Все твои лайки из SoundCloud собраны в разделе «Мои любимые». Переключатель «Номера в лайках» показывает или скрывает порядковые номера треков на обложках.'],
  stats: ['Пример графика прослушиваний за неделю', 'Сравни время по дням и посмотри пять самых прослушиваемых треков и артистов за 7 или 30 дней.']
};

const menu = $('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('path').setAttribute('d',open ? 'M4 4l16 16M20 4 4 20' : 'M2 8h20M2 16h20');
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
$('header').addEventListener('focusout', e => {
  if (e.relatedTarget && !$('header').contains(e.relatedTarget)) toggleMenu(false);
});
matchMedia('(max-width:760px)').onchange = () => toggleMenu(false);

const screenImage = $('#screen');
const address = $('#address span');
document.querySelectorAll('.tabs').forEach(group => {
  const buttons = [...group.querySelectorAll('button')];
  for (const button of buttons) {
    button.setAttribute('aria-pressed',String(button === buttons[0]));
    button.onclick = () => {
      for (const other of buttons) other.setAttribute('aria-pressed',String(other === button));
      const {id,url} = button.dataset;
      if (url) {
        address.textContent = url + '://extensions/';
        $('#status').textContent = '';
        return;
      }
      screenImage.dataset.slide = id;
      screenImage.src = 'screens/' + id + '.png';
      screenImage.alt = captions[id][0];
      $('#caption').textContent = captions[id][1];
    };
  }
});
screenImage.onload = () => {
  if (!reduced.matches) screenImage.animate([{opacity:.55},{opacity:1}],{duration:190});
};
screenImage.onerror = () => {
  $('#caption').textContent = 'Снимок не загрузился. Выбери другой экран или попробуй ещё раз.';
};
$('#address').onclick = async () => {
  const value = address.textContent;
  try {
    await navigator.clipboard.writeText(value);
    if (address.textContent === value) $('#status').textContent = 'Скопировано';
  } catch {
    if (address.textContent !== value) return;
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#status').textContent = 'Адрес выделен. Нажми Ctrl+C';
  }
};
// Статичный вариант фона «Переплетения». Движение оставляем только у выбранной фигуры.
const weave = $('#weave');
for (let i=0; i<32; i++) {
  const f=i/31;
  const path = document.createElementNS(weave.namespaceURI,'path');
  path.setAttribute('d',`M-30 ${465+165*f} C270 ${520-380*f},420 ${820-280*f},760 ${360-165*f} S1120 ${44+700*f},1470 ${290+150*f}`);
  weave.appendChild(path);
}

const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const drawKnot = makeKnot(canvas);
const shapes = Object.keys(figures);
const motion = $('#motion');
let selected=0, phase=0, paused=reduced.matches, visible=false, last=0, frame;
const spin=makeSpin();
let view=identity, drag=null;
function render() {
  if (!selected) drawKnot(phase,view);
  else drawFigure(ctx, canvas.width, phase*2, shapes[selected], '#f9f9f9',view);
}
function animate(now) {
  // Follow display refresh, skipping redundant frames above ~120 Hz.
  if (now-last<8) {
    frame=requestAnimationFrame(animate);
    return;
  }
  const dt=Math.min(now-last,55);
  last=now;
  phase+=dt*.00019;
  view=spin.advance(view,dt);
  render();
  frame = requestAnimationFrame(animate);
}
function refresh() {
  cancelAnimationFrame(frame);
  document.body.classList.toggle('paused',paused);
  motion.title = paused ? 'Запустить анимацию' : 'Остановить анимацию';
  motion.setAttribute('aria-label',motion.title);
  motion.querySelector('path').setAttribute('d',paused ? 'M6 3l15 9-15 9z':'M5 4h5v16H5zm9 0h5v16h-5z');
  if (paused || document.hidden || !visible) spin.reset();
  if (document.hidden || !visible) return;
  const size = Math.min(1024, Math.round(canvas.clientWidth*Math.min(2,Math.max(1.35,devicePixelRatio))));
  if (canvas.width !== size) canvas.width=canvas.height=size;
  render();
  if (!paused) {
    last = performance.now();
    frame = requestAnimationFrame(animate);
  }
}
function selectShape(delta) {
  selected = (selected + delta + shapes.length) % shapes.length;
  spin.reset();
  view = identity;
  phase = 0;
  $('#name').textContent=figures[shapes[selected]];
  $('.count b').textContent=String(selected+1).padStart(2,'0');
  refresh();
}
$('#prev').onclick = () => selectShape(-1);
$('#next').onclick = () => selectShape(1);
$('.player').onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    selectShape(event.key === 'ArrowLeft' ? -1 : 1);
  }
};
function toggleMotion() {
  paused=!paused;
  refresh();
}
motion.onclick = toggleMotion;
canvas.addEventListener('keydown', event => {
  spin.reset();
  const turns = {ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]};
  if (Object.hasOwn(turns,event.key)) view=turnView(view,...turns[event.key]);
  else if (event.key==='Home') view=identity;
  else if (event.key===' ' || event.key==='Enter') {
    if (!event.repeat) toggleMotion();
  } else return;
  event.preventDefault();
  event.stopPropagation();
  refresh();
});
canvas.addEventListener('pointerdown', event => {
  if (drag || !event.isPrimary || event.button!==0) return;
  spin.start(event.timeStamp);
  canvas.setPointerCapture(event.pointerId);
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false,
        scale:Math.PI*1.35/canvas.clientWidth};
  canvas.classList.add('dragging');
});
function dragTo(event) {
  if (!drag || drag.id!==event.pointerId) return;
  const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
  if (!drag.moved && Math.hypot(dx,dy)<5) return;
  drag.moved=true;
  drag.x=event.clientX;
  drag.y=event.clientY;
  spin.move(dx*drag.scale,dy*drag.scale,event.timeStamp);
  view=turnView(view,dx*drag.scale,dy*drag.scale);
  // The animation loop already draws the latest view while running.
  if (paused) render();
}
function endDrag(event) {
  if (!drag || drag.id!==event.pointerId) return;
  if (event.type==='pointerup') {
    dragTo(event);
    if (!paused && drag.moved) spin.release(event.timeStamp);
    else spin.reset();
  } else spin.reset();
  drag=null;
  canvas.classList.remove('dragging');
}
canvas.addEventListener('pointermove',dragTo);
for (const type of ['pointerup','pointercancel','lostpointercapture'])
  canvas.addEventListener(type,endDrag);

reduced.onchange = () => {paused=reduced.matches; refresh();};
new ResizeObserver(refresh).observe(canvas);
new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; refresh(); }).observe(canvas);
document.addEventListener('visibilitychange',refresh);
refresh();

