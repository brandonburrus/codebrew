/* eslint-disable react-perf/jsx-no-new-object-as-prop */
import { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';
import { GOOGLE_TRACKING_ID } from '../constants';

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TRACKING_ID}`}
          strategy='afterInteractive'
        />
        <Script
          strategy='afterInteractive'
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
              // Hey, don't judge me because I'm doing it this way - GA really should build a React SDK
              window.dataLayer = window.dataLayer || [];
              function gtag() {
                dataLayer.push(arguments);
              }
              gtag('js', new Date());
              gtag('config', '${GOOGLE_TRACKING_ID}', {
                page_path: window.location.pathname
              });
            `,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
