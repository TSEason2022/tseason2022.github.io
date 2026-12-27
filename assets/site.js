'use strict';

// Shared by the publication index and the project pages.
const site = (() => {
  const byId = (id) => document.getElementById(id);
  const dialog = byId('citation-dialog');
  const field = byId('citation-text');
  const copy = byId('copy-citation');
  const status = byId('citation-status');
  const copyLabel = copy.textContent;
  let copyTimer;
  let copyRequest = 0;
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

  function resetCopy() {
    clearTimeout(copyTimer);
    copy.textContent = copyLabel;
    status.textContent = '';
  }

  if (dialog) {
    byId('close-citation').addEventListener('click', () => dialog.close());
    for (const card of document.querySelectorAll('.publication-card')) {
      const title = card.querySelector('.title-link');
      const cite = card.querySelector('.citation-btn');
      cite.setAttribute('aria-describedby', title.parentElement.id);
      cite.addEventListener('click', () => {
        ++copyRequest;
        resetCopy();
        // Retain inline MathML without duplicating the link or its heading.
        byId('citation-paper').replaceChildren(...title.cloneNode(true).childNodes);
        field.value = card.querySelector('.entry').content.textContent.trim();
        dialog.showModal();
        field.scrollTop = 0;
      });
      card.querySelector('.share-btn').addEventListener('click', () => share(card));
    }
  }

  copy.addEventListener('click', async () => {
    const request = ++copyRequest;
    resetCopy();
    const bib = field || byId('bibtex');
    const copied = await copyText(field ? field.value : bib.textContent);
    // A permission prompt may outlast the dialog, or a different citation may open.
    if (request !== copyRequest || (dialog && !dialog.open)) return;
    if (copied) {
      // On project pages the live status can be below a long BibTeX entry.
      if (!dialog) copy.textContent = 'Copied';
      status.textContent = 'BibTeX citation copied.';
      copyTimer = setTimeout(resetCopy, 3200);
    } else {
      if (field) {
        field.focus();
        field.select();
      } else {
        window.getSelection().selectAllChildren(bib);
      }
      status.textContent = 'Citation selected. Use Copy or press Ctrl+C or ⌘C.';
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
