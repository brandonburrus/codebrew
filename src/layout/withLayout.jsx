import Footer from '../components/Footer';

/**
 * TODO: Add docs
 */
export default function withLayout(Component) {
  return props => {
    return (
      <main className='flex flex-col min-h-screen'>
        <div className='flex-grow'>
          <Component {...props} />
        </div>
        <Footer />
      </main>
    );
  };
}
