import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import HeadComponent from '../components/Head';
import { Azeret_Mono } from 'next/font/google';
/**
 * TODO: Add docs
 */
const fragment_mono = Azeret_Mono({
  variable: '--font-azeret-mono',
  display: 'swap',
  subsets: ['latin'],
});
export default function withLayout(Component, pageType) {
  return props => {
    return (
      <main className={`flex flex-col min-h-screen ${fragment_mono.variable} font-sans`}>
        <HeadComponent pageType={pageType} />
        <Navbar pageType={pageType} />
        <div>
          <Component {...props} />
        </div>
        <Footer />
      </main>
    );
  };
}
