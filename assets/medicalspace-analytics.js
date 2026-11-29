/* Google Analytics 4: MedicalSpace Website only. */
(() => {
  if (!['medicalspace.app', 'www.medicalspace.app'].includes(location.hostname)) return;
  if (window.__medicalSpaceAnalyticsStarted) return;
  window.__medicalSpaceAnalyticsStarted = true;
  const measurementId = 'G-YHB2YMZ952';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);
})();
