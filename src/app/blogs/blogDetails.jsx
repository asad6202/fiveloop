import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Link2,
  Check,
} from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { FaLinkedin } from 'react-icons/fa';
import CtaBanner from '../../components/Sections/CtaBanner';
import BlogCard from '../../components/Sections/BlogCard';
import { Badge, Button } from '../../components/Ui';
import {
  formatPostDate,
  getPostBySlug,
  getRelatedPosts,
} from '../../data/blog';

const BlogPostContent = ({ blocks }) => (
  <div className="prose-blog space-y-6">
    {blocks.map((block, index) => {
      if (block.type === 'h2') {
        return (
          <h2
            key={index}
            className="font-display text-2xl sm:text-3xl font-bold text-navy pt-4"
          >
            {block.text}
          </h2>
        );
      }

      if (block.type === 'ul') {
        return (
          <ul key={index} className="space-y-2 pl-1">
            {block.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-text-muted leading-relaxed"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={index} className="text-base sm:text-lg text-text-muted leading-relaxed">
          {block.text}
        </p>
      );
    })}
  </div>
);

const BlogDetails = () => {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const post = getPostBySlug(slug);
  const related = useMemo(
    () => getRelatedPosts(post?.related || []),
    [post],
  );

  const shareUrl = typeof window !== 'undefined'
    ? window.location.href
    : `https://www.thefiveloop.com/blogs/${slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!post) {
    return (
      <div className="min-h-[70vh] bg-navy flex flex-col items-center justify-center text-white p-6 text-center">
        <h1 className="text-4xl font-bold font-display mb-4">Post Not Found</h1>
        <p className="text-white/60 mb-8 max-w-md">
          This article does not exist or may have been moved.
        </p>
        <Button to="/blogs" variant="primary">
          Back to Blog
        </Button>
      </div>
    );
  }

  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  return (
    <>
      <section className="bg-bg-subtle pt-28 pb-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-text-muted mb-8">
            <Link to="/blogs" className="hover:text-navy transition-colors">
              Blog
            </Link>
            <ChevronRight size={14} className="text-gold/70" aria-hidden="true" />
            <span className="text-navy font-medium truncate max-w-[16rem] sm:max-w-md">
              {post.title}
            </span>
          </nav>

          <Badge variant="gold">{post.tag}</Badge>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight max-w-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-text-muted">
            {formatPostDate(post.date)} · {post.readTime}
          </p>

          <div
            className={`mt-8 aspect-[21/9] max-h-[360px] rounded-xl bg-gradient-to-br ${post.coverGradient} overflow-hidden relative`}
          >
            {post.coverImage && (
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      <article className="bg-white py-12 sm:py-16">
        <div className="max-w-2xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10 pb-8 border-b border-border">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold text-sm font-bold"
              aria-hidden="true"
            >
              {post.author.initials}
            </div>
            <div>
              <p className="font-semibold text-navy text-sm">{post.author.name}</p>
              <p className="text-xs text-text-muted">{post.author.role}</p>
            </div>
          </div>

          <BlogPostContent blocks={post.content} />

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm font-semibold text-navy mb-3">Share this post</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={twitterHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-navy hover:border-gold transition-colors"
              >
                <FaXTwitter size={14} aria-hidden="true" />
                X / Twitter
              </a>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-navy hover:border-gold transition-colors"
              >
                <FaLinkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-navy hover:border-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </div>

          <Link
            to="/blogs"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Blog
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-bg-subtle py-16 border-t border-border">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-8">
              Related Posts
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
};

export default BlogDetails;
