const demo = document.querySelector('#split-bill');
const bill = demo.querySelector('#bill');
const party = demo.querySelector('#party');
const share = demo.querySelector('#share');
const hint = demo.querySelector('#bill-hint');
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function updateSplit() {
  const billValid = bill.validity.valid;
  const partyValid = party.validity.valid;
  demo.querySelector('#less').disabled = partyValid && party.valueAsNumber === 1;
  demo.querySelector('#more').disabled = partyValid && party.valueAsNumber === 99;
  bill.setAttribute('aria-invalid', String(!billValid));
  party.setAttribute('aria-invalid', String(!partyValid));

  let amount = '—';
  let message;
  if (!billValid) {
    message = 'Enter $0–$9,999,999, with at most two decimal places.';
  } else if (!partyValid) {
    message = 'Enter a whole number from 1 to 99.';
  } else {
    const cents = Math.round(bill.valueAsNumber * 100);
    amount = dollars.format(Math.round(cents / party.valueAsNumber) / 100);
    message = 'Rounded to the nearest cent.';
  }

  if (share.value !== amount) share.value = amount;
  if (hint.textContent !== message) hint.textContent = message;
}

demo.addEventListener('input', updateSplit);
demo.addEventListener('change', updateSplit);
demo.addEventListener('submit', event => event.preventDefault());
demo.querySelector('fieldset').disabled = false;
updateSplit();

function stepParty(delta) {
  const previous = Number.isFinite(party.valueAsNumber) ? Math.round(party.valueAsNumber) : 0;
  party.value = Math.min(99, Math.max(1,previous + delta));
  updateSplit();
}
demo.querySelector('#less').addEventListener('click', () => stepParty(-1));
demo.querySelector('#more').addEventListener('click', () => stepParty(1));

const items = document.querySelector('#items');
const add = document.querySelector('#add-item');
const input = add.querySelector('input');
function countPacked() {
  document.querySelector('#total').value =
    items.querySelectorAll(':checked').length + ' of ' + items.children.length + ' packed';
}
function addItem(name) {
  const row = document.createElement('li');
  const label = document.createElement('label');
  const check = document.createElement('input');
  check.type = 'checkbox';
  const text = document.createElement('span');
  text.textContent = name;
  label.append(check,text);
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = '×';
  remove.setAttribute('aria-label','Remove ' + name);
  remove.addEventListener('click', () => {
    const next = row.nextElementSibling || row.previousElementSibling;
    row.remove();
    countPacked();
    (next ? next.querySelector('button') : input).focus();
  });
  row.append(label,remove);
  items.append(row);
  countPacked();
}
['Phone','Keys','Wallet','Charger'].forEach(addItem);
items.addEventListener('change',countPacked);
add.addEventListener('submit',event => {
  event.preventDefault();
  if (input.value.trim()) {
    addItem(input.value.trim());
    items.scrollTop = items.scrollHeight;
  }
  input.value = '';
  input.focus();
});

// Tokyo is UTC+9 year round. Use IANA zones for London and New York daylight time.
const hour = document.querySelector('#hour');
const zones = [
  ['Tokyo','Asia/Tokyo'], ['London','Europe/London'], ['New York','America/New_York']
].map(([name,timeZone]) => {
  const row = document.createElement('div');
  const day = document.createElement('small');
  const time = document.createElement('b');
  row.append(name,day,time);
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
hour.addEventListener('input',updateClock);
updateClock();

const prompts = document.querySelector('#prompts');
for (const button of prompts.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    for (const choice of prompts.querySelectorAll('button')) {
      const active = choice === button;
      choice.setAttribute('aria-pressed',String(active));
      document.getElementById(choice.getAttribute('aria-controls')).hidden = !active;
    }
    updateClock();
    // Bring the result into reach on a phone without moving keyboard focus.
    const tool = document.getElementById(button.getAttribute('aria-controls'));
    if (matchMedia('(max-width: 820px)').matches && tool.getBoundingClientRect().bottom > innerHeight) {
      tool.scrollIntoView({block:'nearest'});
    }
  });
}
prompts.hidden = false;

// Deep links and non-scripted visits can still reach the original film.
const dialog = document.createElement('dialog');
if (dialog.showModal) {
  const film = document.querySelector('#intro-video');
  const movie = document.querySelector('#skyline');
  const watch = document.querySelector('#watch');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'close';
  close.setAttribute('aria-label','Close film');
  close.textContent = '×';
  dialog.setAttribute('aria-labelledby','skyline-title');
  film.before(dialog);
  dialog.append(close,film);
  function openFilm() {
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function isFilmLink() {
    return ['#intro-video','#skyline','#skyline-title'].includes(location.hash);
  }
  watch.addEventListener('click',event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openFilm();
    movie.play().catch(() => {}); // Native controls remain available if playback is blocked.
  });
  close.addEventListener('click',() => dialog.close());
  dialog.addEventListener('click',event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close',() => {
    movie.pause();
    if (isFilmLink()) history.replaceState(null,'',location.href.split('#')[0]);
  });
  if (isFilmLink()) openFilm();
  window.addEventListener('hashchange',() => {
    if (isFilmLink()) openFilm();
    else if (dialog.open) dialog.close();
  });
}
