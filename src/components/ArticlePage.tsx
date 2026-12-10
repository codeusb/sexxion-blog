import { GiscusComments } from "./GiscusComments";
import { MarkdownContent } from "./MarkdownContent";
import type { BlogPost } from "../types/blog";

type ArticlePageProps = {
  post: BlogPost;
  onNavigate: (slug: string) => void;
  theme: "light" | "dark";
};

const GITHUB_REPO = "codeusb/sexxion-blog";

export function ArticlePage({ post, onNavigate, theme }: ArticlePageProps) {
  return (
    <main className="page page-article">
      <article className="article">
        <button className="back-link" onClick={() => onNavigate("home")}>
          Back to Home
        </button>

        <header className="article-header">
          <h1>{post.title}</h1>
          <p className="article-meta">
            <span>{post.dateLabel}</span>
            <span>{post.readingTime}</span>
          </p>
        </header>

        <div className="article-layout">
          <div className="article-main">
            <MarkdownContent
              assetBasePath={post.assetBasePath}
              markdown={post.markdown}
            />

            <GiscusComments
              repo={GITHUB_REPO}
              term={post.slug}
              theme={theme}
            />
          </div>

          {post.toc.length > 0 ? (
            <aside className="toc-rail">
              <nav className="toc" aria-label="table of contents">
                <p className="toc-title">On this page</p>
                <ol className="toc-list">
                  {post.toc.map((item) => (
                    <li
                      className={`toc-item toc-item-${item.level}`}
                      key={item.id}
                    >
                      <a
                        aria-label={item.text}
                        data-label={item.text}
                        href={`#${item.id}`}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}
        </div>
      </article>
    </main>
  );
}
