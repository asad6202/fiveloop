import { Button } from '../components/Ui';

const NotFound = () => {
  return (
    <section className="min-h-[70vh] bg-navy flex flex-col items-center justify-center text-white p-6 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
        // 404
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold font-display mb-4">
        Page Not Found
      </h1>
      <p className="text-white/60 mb-8 max-w-md">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Button to="/" variant="primary">
        Back to Home
      </Button>
    </section>
  );
};

export default NotFound;
