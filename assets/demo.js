const demo = document.querySelector('#split-bill');
const bill = demo.querySelector('#bill');
const party = demo.querySelector('#party');
const share = demo.querySelector('#share');
const hint = demo.querySelector('#bill-hint');
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function updateSplit() {
  const billValid = bill.validity.valid;
  const partyValid = party.validity.valid;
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
