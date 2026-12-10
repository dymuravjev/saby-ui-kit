'use strict';
const result = document.getElementById('result');
let count = 0;
for (const button of document.querySelectorAll('[data-command]')) {
  let spaceDown = false;
  const disabled = () => button.getAttribute('aria-disabled') === 'true';
  function release() {
    spaceDown = false;
    button.classList.remove('is-active');
  }
  button.addEventListener('click', () => {
    if (!disabled()) result.textContent = button.dataset.command + ' · ' + ++count;
  });
  button.addEventListener('keydown', event => {
    if (event.target !== button || disabled() || ![' ', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    if (event.repeat) return;
    if (event.key === 'Enter') button.click();
    else {
      spaceDown = true;
      button.classList.add('is-active');
    }
  });
  button.addEventListener('keyup', event => {
    if (event.key !== ' ' || !spaceDown) return;
    event.preventDefault();
    release();
    if (!disabled()) button.click();
  });
  button.addEventListener('blur', release);
}
