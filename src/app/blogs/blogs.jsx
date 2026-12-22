import CtaBanner from '../../components/Sections/CtaBanner';
import BlogCard from '../../components/Sections/BlogCard';
import { blogPosts } from '../../data/blog';

const Blogs = () => {
  return (
    <>
      <section className="bg-navy py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            // Engineering Notes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl">
            Insights From the Engineers Who Ship
          </h1>
          <p className="mt-5 text-white/65 max-w-xl text-lg">
            Technical writing from production systems — not theory.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
};

export default Blogs;
