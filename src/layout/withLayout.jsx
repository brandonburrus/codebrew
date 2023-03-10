import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import HeadComponent from '../components/Head';

/**
 * TODO: Add docs
 */

export default function withLayout(Component, pageType) {
  return props => {
    return (
      <main className={`flex flex-col min-h-screen  font-sans`}>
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
