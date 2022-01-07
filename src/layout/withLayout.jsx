import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

/**
 * TODO: Add docs
 */
export default function withLayout(Component) {
  return props => {
    return (
      <main className='flex flex-col min-h-screen'>
        <Navbar />
        <div className='flex flex-grow relative'>
          <Component {...props} />
        </div>
        <Footer />
      </main>
    );
  };
}
