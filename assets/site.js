'use strict';

// Shared by the publication index and the project pages.
const site = (() => {
  const byId = (id) => document.getElementById(id);
  const dialog = byId('citation-dialog');
  const field = byId('citation-text');
  const notification = byId('notification');
  let noticeTimer;

  function notify(message) {
    if (!notification) return;
    clearTimeout(noticeTimer);
    notification.textContent = message;
    notification.classList.add('visible');
    noticeTimer = setTimeout(() => notification.classList.remove('visible'), 3200);
  }

  async function copyText(value) {
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch {
      /* Try the selected-text fallback below. */
    }
    const text = document.createElement('textarea');
    text.value = value;
    text.readOnly = true;
    text.style.cssText = 'position:fixed;left:-9999px;top:0';
    const previous = document.activeElement;
    (dialog?.open ? dialog : document.body).appendChild(text);
    text.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      text.remove();
      previous?.focus({ preventScroll: true });
    }
  }

  async function share(card) {
    const link = card.querySelector('.title-link');
    const url = link.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: link.getAttribute('aria-label') || link.textContent.trim(), url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    notify((await copyText(url)) ? 'Project link copied.' : 'Use the project title to copy the link.');
  }

  if (dialog) {
    byId('close-citation').addEventListener('click', () => dialog.close());
    for (const card of document.querySelectorAll('.publication-card')) {
      card.querySelector('.citation-btn').addEventListener('click', () => {
        field.value = card.querySelector('.entry').content.textContent.trim();
        byId('citation-status').textContent = '';
        dialog.showModal();
      });
      card.querySelector('.share-btn').addEventListener('click', () => share(card));
    }
  }

  byId('copy-citation').addEventListener('click', async () => {
    const bib = field || byId('bibtex');
    const copied = await copyText(field ? field.value : bib.textContent);
    byId('citation-status').textContent = copied
      ? 'BibTeX citation copied.'
      : 'Use your keyboard to copy the selection.';
    if (!copied) {
      if (field) {
        field.focus();
        field.select();
      } else {
        window.getSelection().selectAllChildren(bib);
      }
    }
  });

  byId('year').textContent = new Date().getFullYear();
  // Leave the default illustration and explanation usable without scripting.
  function choices(container, change) {
    const buttons = container.querySelectorAll('button[aria-pressed]');
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        for (const other of buttons) other.setAttribute('aria-pressed', String(button === other));
        change(index, button);
      });
    });
    container.hidden = false;
  }

  return { notify, copyText, choices };
})();
