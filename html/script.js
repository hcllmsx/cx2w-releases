const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');

if (copyButton && copyStatus) {
  copyButton.addEventListener('click', async () => {
    const qqNumber = copyButton.dataset.copy;
    try {
      await navigator.clipboard.writeText(qqNumber);
      copyStatus.textContent = 'QQ 号已复制。';
    } catch {
      copyStatus.textContent = `QQ 号：${qqNumber}`;
    }
  });
}

const qrHover = document.querySelector('.qr-hover');
const qrButton = document.querySelector('.qr-button');

if (qrHover && qrButton) {
  qrButton.addEventListener('click', () => {
    const isOpen = qrHover.classList.toggle('is-open');
    qrButton.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!qrHover.contains(event.target)) {
      qrHover.classList.remove('is-open');
      qrButton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      qrHover.classList.remove('is-open');
      qrButton.setAttribute('aria-expanded', 'false');
      qrButton.blur();
    }
  });
}
