import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
/**
 * TODO: Add docs
 */
export default function withLayout(Component, pageType) {
  return props => {
    return (
      <main className='flex flex-col min-h-screen'>
        <Navbar pageType={pageType} />
        <div>
          <Component {...props} />
        </div>
        <Footer />
      </main>
    );
  };
}
