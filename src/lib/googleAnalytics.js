import { GOOGLE_TRACKING_ID } from '../constants';

export function recordPageView(url) {
  if (window && window.gtag) {
    window.gtag('config', GOOGLE_TRACKING_ID, {
      // eslint-disable-next-line camelcase
      page_path: url,
    });
  }
}

export function recordEvent(action, params) {
  if (window && window.gtag) {
    window.gtag('event', action, params);
  }
}
