// Google Analytics. The measurement ID is on this script's own element (data-id), so it is written in one
// place, src/site/config.ts. The page's security header allows no script written into the page, hence a file.
(() => {
  const id = document.currentScript?.dataset.id;
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  // Where the law asks for consent before analytics cookies (the EEA, the United Kingdom, Switzerland), nothing
  // is stored: there is no consent banner to ask with. Everywhere else Google's defaults apply.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    region: [
      'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
      'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
    ],
  });
  gtag('js', new Date());
  gtag('config', id);
})();
