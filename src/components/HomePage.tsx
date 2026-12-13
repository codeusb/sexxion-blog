import type { BlogPost } from "../types/blog";

type HomePageProps = {
  posts: BlogPost[];
  onOpenPost: (slug: string) => void;
};

export function HomePage({ posts, onOpenPost }: HomePageProps) {
  return (
    <main className="page home">
      <header className="hero">
        <h1 className="hero__title">sexxion</h1>
        <p className="hero__subtitle">
          写代码，做项目，也把过程认真记录下来。
        </p>
      </header>

      <section className="recent" aria-label="文章列表">
        <div className="recent__header">
          <h2>最新文章</h2>
          <span className="recent__count">{posts.length} 篇</span>
        </div>

        <div className="post-list">
          {posts.map((post) => (
            <button
              className="post-item"
              key={post.slug}
              onClick={() => onOpenPost(post.slug)}
              type="button"
            >
              <span className="post-item__row">
                <span className="post-item__title">{post.title}</span>
                <span className="post-item__date">{post.dateLabel}</span>
              </span>
              {post.summary ? (
                <span className="post-item__summary">{post.summary}</span>
              ) : null}
              <span className="post-item__meta">
                <span>{post.readingTime}</span>
                {post.tags.map((tag) => (
                  <span className="post-item__tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
