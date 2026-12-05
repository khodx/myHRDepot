import { useEffect } from 'react';

const SELECTOR =
  '.vrow button,.mtabs button,.macts .btn,.tool .btn,.backbar .btn,.askchips .btn,.top .btn';

export function useMhdStableControlWidths(rootId = 'app') {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return undefined;

    let busy = false;

    const fix = () => {
      if (busy) return;
      busy = true;
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((element) => {
        const text = element.textContent ?? '';
        if (element.dataset.mw && element.dataset.mwText === text) return;
        if (element.dataset.mwText !== undefined) element.style.minWidth = '';
        if (!element.offsetWidth) return;

        const hadOn = element.classList.contains('on');
        const originalFontWeight = element.style.fontWeight;
        let maxWidth = element.offsetWidth;

        [true, false].forEach((on) => {
          element.classList.toggle('on', on);
          element.style.fontWeight = '700';
          maxWidth = Math.max(maxWidth, element.offsetWidth);
          element.style.minWidth = '';
        });

        element.classList.toggle('on', hadOn);
        element.style.fontWeight = originalFontWeight;
        element.style.minWidth = `${maxWidth}px`;
        element.dataset.mw = '1';
        element.dataset.mwText = text;
      });
      busy = false;
    };

    const observer = new MutationObserver(fix);
    // characterData too: React updates existing text nodes in place instead of replacing them.
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    fix();

    return () => observer.disconnect();
  }, [rootId]);
}
