import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../Ui';
import { formatPostDate } from '../../data/blog';

const BlogCard = ({ post }) => {
  if (!post) return null;

  return (
    <article className="group bg-white border border-border rounded-xl overflow-hidden transition-all duration-200 hover:border-gold hover:shadow-sm">
      <Link
        to={`/blogs/${post.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        aria-label={`Read post: ${post.title}`}
      >
        <div
          className={`aspect-video bg-gradient-to-br ${post.coverGradient || 'from-navy to-navy-light'} relative overflow-hidden`}
        >
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-transparent flex items-end p-5">
            <span className="font-display text-white/95 text-lg font-bold line-clamp-2">
              {post.title}
            </span>
          </div>
        </div>

        <div className="p-5">
          <Badge variant="gold">{post.tag}</Badge>
          <h3 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-navy-light transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-text-muted line-clamp-2">{post.excerpt}</p>
          <p className="mt-4 text-xs text-text-muted">
            {formatPostDate(post.date)} · {post.readTime}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold">
            Read Post
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default BlogCard;
