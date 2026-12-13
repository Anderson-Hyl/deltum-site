// Tokyo is UTC+9 year round. Use IANA zones for London and New York daylight time.
const hour = document.querySelector('#hour');
const zones = [
  ['Tokyo','Asia/Tokyo'], ['London','Europe/London'], ['New York','America/New_York']
].map(([name,timeZone]) => {
  const row = document.createElement('div');
  const day = document.createElement('small');
  const time = document.createElement('b');
  row.append(name,time,day);
  document.querySelector('#cities').append(row);
  const format = new Intl.DateTimeFormat('en-GB',{timeZone,day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  return {format,day,time};
});
function updateClock() {
  const tokyo = new Date(Date.now() + 9*3600000);
  const instant = tokyo.setUTCHours(-9,Number(hour.value)*30,0,0);
  const local = zones.map(({format}) => Object.fromEntries(
    format.formatToParts(instant).map(({type,value}) => [type,value])
  ));
  zones.forEach(({day,time},i) => {
    day.textContent = local[i].day === local[0].day ? 'Today' : 'Yesterday';
    time.textContent = local[i].hour + ':' + local[i].minute;
  });
  hour.setAttribute('aria-valuetext',zones[0].time.textContent);
}
hour.addEventListener('input',() => { updateClock(); drawClock(+hour.value); });
updateClock();


const get = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('.collection [aria-controls]')];
const scenes = tabs.map(tab => get(tab.getAttribute('aria-controls')));
const play = get('play');
const wave = get('wave');
const action = play.querySelector('span');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const beat = .75;
const duration = notes.length * beat;
let audio, bus, frame, start;
let current = 0;
let guests = 4;
const bars = notes.flatMap((pitch,i) => [pitch,(notes[i+1] || 6)*.78]).map(n => {
  const bar = document.createElement('i');
  bar.style.height = (n*1.55+4)+'px';
  wave.append(bar);
  return bar;
});
function stop() {
  if(!bus) return;
  cancelAnimationFrame(frame);
  bus.disconnect();
  bus = null;
  play.classList.remove('on');
  wave.classList.remove('playing');
  action.textContent = 'Play melody';
  get('time').textContent = '0:12';
  if (current === 0) drawCity();
}
let lastPaint = 0;
function animate() {
  const t = Math.max(0,audio.currentTime-start);
  if (t >= duration) return stop();
  bars.forEach((bar,i) => bar.classList.toggle('lit', i/bars.length <= t/duration));
  get('time').textContent = '0:' + String(Math.ceil(duration-t)).padStart(2,'0');
  if (!reduced.matches && (t < lastPaint || t-lastPaint >= 1/30)) {
    drawCity(t/beat);
    lastPaint=t;
  }
  frame=requestAnimationFrame(animate);
}
function tone(pitch,at) {
  const osc = audio.createOscillator();
  const env = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.value = 130.81 * 2**(pitch/12);
  env.gain.setValueAtTime(0,at);
  env.gain.linearRampToValueAtTime(.12,at+.023);
  env.gain.exponentialRampToValueAtTime(.0001,at+.96);
  osc.connect(env).connect(bus);
  osc.start(at);
  osc.stop(at+1);
}
play.addEventListener('click',async () => {
  if (bus) return stop();
  try {
    audio ??= new AudioContext();
    await audio.resume();
    if (bus || document.hidden || current !== 0) return;
    bus = audio.createGain();
    bus.connect(audio.destination);
    start = audio.currentTime+.04;
    notes.forEach((pitch,i) => {
      if(pitch!==null) tone(pitch,start+i*beat);
    });
    play.classList.add('on');
    wave.classList.add('playing');
    action.textContent = 'Stop melody';
    animate();
  } catch {
    stop();
    action.textContent = 'Retry audio';
  }
});

window.addEventListener('pagehide', stop);
document.addEventListener('visibilitychange', () => { if(document.hidden) stop(); });
get('watch').addEventListener('click', stop);
get('info').addEventListener('click', stop);
const bill = get('bill');
const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
function split() {
  const valid=bill.validity.valid;
  bill.setAttribute('aria-invalid',String(!valid));
  get('party').textContent=guests;
  get('less').disabled = guests===1;
  get('more').disabled = guests===12;
  const cents=Math.round(100*bill.valueAsNumber);
  get('share').value=valid ? usd.format(Math.round(cents/guests)/100) : '—';
  get('hint').textContent=valid ? 'Rounded to the nearest cent.' : 'Enter $0 to $9,999 with up to two decimal places.';
}
bill.addEventListener('input',split);
for(const [id,delta] of [['more',1],['less',-1]]) {
  get(id).addEventListener('click',() => {
    guests+=delta;
    split();
    drawDinner(guests);
  });
}
function paint(index) {
  if (index === 0) drawCity();
  if (index === 1) drawClock(+hour.value);
  if (index === 2) drawDinner(guests);
}
function showScene(index) {
  if (current === index) return;
  stop();
  current=index;
  const stage=document.querySelector('.stage');
  stage.classList.remove('enter');
  document.documentElement.dataset.scene=scenes[index].id;
  scenes.forEach((scene,i) => {
    scene.hidden=i!==index;
    tabs[i].setAttribute('aria-pressed',i===index);
  });
  updateClock();
  paint(current);
  get('announcement').textContent=scenes[index].querySelector('h2').innerText;
  void stage.offsetWidth;
  stage.classList.add('enter');
}
tabs.forEach((tab,i) => tab.addEventListener('click',() => showScene(i)));
get('prev').addEventListener('click',() => showScene((current+2)%3));
get('next').addEventListener('click',() => showScene((current+1)%3));
document.querySelector('.collection').addEventListener('keydown',e => {
  if (e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
  e.preventDefault();
  showScene((current+(e.key==='ArrowRight'?1:2))%3);
  tabs[current].focus();
});

c.scale(2,2);
split();
paint(0);
document.querySelector('.collection').hidden=false;
if(window.AudioContext) play.parentElement.hidden=false;
// Capture the three miniature prints using the same drawing code.
tabs.forEach((tab,i) => {
  if(i) paint(i);
  const thumb=tab.querySelector('canvas');
  thumb.getContext('2d').drawImage(art,0,0,thumb.width,thumb.height);
});
paint(0);

// Dialogs
function prepareDialog(id,link,anchors) {
  const dialog=document.createElement('dialog');
  if (!dialog.showModal) return;
  const panel=get(id);
  const close=document.createElement('button');
  close.textContent='×';
  close.setAttribute('aria-label','Close');
  dialog.setAttribute('aria-labelledby',panel.getAttribute('aria-labelledby'));
  panel.before(dialog);
  dialog.append(close,panel);
  const linked=()=>anchors.includes(location.hash.slice(1));
  function open() {
    stop();
    dialog.showModal();
    dialog.scrollTop=0;
  }
  get(link).addEventListener('click',e=>{
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    open();
    panel.querySelector('video')?.play().catch(()=>{});
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener('close',()=>{
    panel.querySelector('video')?.pause();
    if (linked()) history.replaceState(null,'',location.href.split('#')[0]);
  });
  if(linked()) open();
  window.addEventListener('hashchange',()=>{
    if(linked()) open();
    else if(dialog.open) dialog.close();
  });
}
prepareDialog('about','info',['about','how','start']);
prepareDialog('intro-video','watch',['intro-video','skyline','skyline-title']);
