'use strict';

const preview = document.querySelector('[data-preview]');
if (preview) {
  const controls = preview.querySelector('.controls');
  controls.hidden = false;
  const buttons = controls.querySelectorAll('button');
  const chrome = preview.querySelector('.chrome');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      chrome.hidden = button === buttons[1];
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
    });
  }
}

for (const code of document.querySelectorAll('pre > code')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');
  let reset;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      button.textContent = 'Selected';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
  code.after(button);
}
