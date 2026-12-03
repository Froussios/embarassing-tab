// Favicons drawn in the visual language of the kind of site each title implies.
// Genre look-alikes only: no real brand marks. 32x32 grid, legible at 16px.
(function () {
  const sq = (fill) => `<rect width="32" height="32" rx="7" fill="${fill}"/>`;
  const bold = 'font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" text-anchor="middle"';

  window.FAVICONS = {
    // --- adult-site genre ---
    xxx: sq("#0D0D0D") +
      `<g stroke="#FF2A4D" stroke-width="3.2" stroke-linecap="round">` +
      [5, 13, 21].map(x => `<path d="M${x} 10l6 12M${x + 6} 10l-6 12"/>`).join("") + `</g>`,
    age18: `<circle cx="16" cy="16" r="15.5" fill="#E3122F"/>` +
      `<text x="15.5" y="21.5" ${bold} font-size="15" fill="#fff" letter-spacing="-1">18+</text>`,
    hd: sq("#1A1A1A") + `<path d="M10 8.5v15l12-7.5z" fill="#fff"/>` +
      `<rect x="17" y="1.5" width="14" height="9" rx="2.5" fill="#FF3B30"/>` +
      `<text x="24" y="8.8" ${bold} font-size="7" fill="#fff">HD</text>`,
    cam: sq("#1B0B14") + `<circle cx="16" cy="13" r="8.5" fill="#fff"/><circle cx="16" cy="13" r="4.2" fill="#1B0B14"/>` +
      `<path d="M10 27.5h12l-2.5-5h-7z" fill="#fff"/><circle cx="26.5" cy="5.5" r="3.4" fill="#FF2A4D"/>`,
    dating: sq("#FF3D6E") +
      `<path d="M16 29c-1-3-9-9.5-9-16a9 9 0 0 1 18 0c0 6.5-8 13-9 16z" fill="#fff"/>` +
      `<path d="M16 18.5l-4-3.7a2.4 2.4 0 0 1 4-2.6 2.4 2.4 0 0 1 4 2.6z" fill="#FF3D6E"/>`,

    // --- work / internet genre ---
    jobs: sq("#2557A7") + `<rect x="6" y="11" width="20" height="14" rx="2.5" fill="#fff"/>` +
      `<path d="M12 11V8.5A1.5 1.5 0 0 1 13.5 7h5A1.5 1.5 0 0 1 20 8.5V11" fill="none" stroke="#fff" stroke-width="2.2"/>` +
      `<rect x="6" y="16" width="20" height="1.6" fill="#2557A7"/>`,
    forum: `<circle cx="16" cy="16" r="15.5" fill="#F2622E"/>` +
      `<path d="M8 10.5A3.5 3.5 0 0 1 11.5 7h9A3.5 3.5 0 0 1 24 10.5v6a3.5 3.5 0 0 1-3.5 3.5H15l-5 4v-4.2A3.5 3.5 0 0 1 8 16.5z" fill="#fff"/>` +
      `<g fill="#F2622E"><circle cx="12" cy="13.5" r="1.5"/><circle cx="16" cy="13.5" r="1.5"/><circle cx="20" cy="13.5" r="1.5"/></g>`,
    search: `<circle cx="16" cy="16" r="15" fill="#fff" stroke="#D5DAE3" stroke-width="1.5"/>` +
      `<circle cx="14" cy="14" r="6" fill="none" stroke="#3D5AFE" stroke-width="3"/>` +
      `<path d="M18.5 18.5l5.5 5.5" stroke="#3D5AFE" stroke-width="3.4" stroke-linecap="round"/>`,
    chat: sq("#5146D8") +
      `<path d="M6 9a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-6l-4 3v-3.2A3 3 0 0 1 6 14z" fill="#fff"/>` +
      `<path d="M23 12h1a3 3 0 0 1 3 3v5a3 3 0 0 1-2 2.8V26l-4-3h-5a3 3 0 0 1-3-3v-1h4a6 6 0 0 0 6-6z" fill="#B9B3FF"/>`,
    video: sq("#159A8C") + `<rect x="5" y="10" width="15" height="12" rx="3" fill="#fff"/><path d="M21 14.5l6-3.5v10l-6-3.5z" fill="#fff"/>`,
    mail: sq("#2F6FDE") + `<rect x="5" y="9" width="22" height="15" rx="2.5" fill="#fff"/>` +
      `<path d="M6 10.5l10 7.5 10-7.5" fill="none" stroke="#2F6FDE" stroke-width="2" stroke-linejoin="round"/>`,
    reviews: sq("#12A150") +
      `<path d="M16 5.5l3.2 6.6 7.2 1-5.2 5 1.3 7.2L16 21.9l-6.5 3.4 1.3-7.2-5.2-5 7.2-1z" fill="#fff"/>`,
    docs: `<path d="M7 3h13l7 7v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#4C5BD4"/>` +
      `<path d="M20 3v7h7" fill="#B7BEF5"/><g fill="#fff"><rect x="9" y="14" width="14" height="2" rx="1"/>` +
      `<rect x="9" y="18.5" width="14" height="2" rx="1"/><rect x="9" y="23" width="9" height="2" rx="1"/></g>`,

    // --- kid / family genre ---
    qa: `<circle cx="16" cy="16" r="15.5" fill="#FFC628"/>` +
      `<text x="16" y="24.5" ${bold} font-size="22" fill="#1F1A00">?</text>`,
    health: sq("#1E9E58") + `<path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff"/>`
  };

  window.faviconHref = function (key) {
    const body = window.FAVICONS[key] || window.FAVICONS.search;
    return "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`);
  };
})();
