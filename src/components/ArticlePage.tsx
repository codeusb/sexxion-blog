import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { GiscusComments } from "./GiscusComments";
import { MarkdownContent } from "./MarkdownContent";
import type { BlogPost, TocItem } from "../types/blog";

type ArticlePageProps = {
  post: BlogPost;
  onNavigate: (slug: string) => void;
  theme: "light" | "dark";
};

const GITHUB_REPO = "codeusb/sexxion-blog";
const TOC_ROW_HEIGHT = 32;
const TOC_RAIL_X = 7;

export function ArticlePage({ post, onNavigate, theme }: ArticlePageProps) {
  const [activeId, setActiveId] = useState(post.toc[0]?.id ?? "");

  useEffect(() => {
    if (post.toc.length === 0) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      let current = post.toc[0].id;

      for (const item of post.toc) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= 96) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [post.slug, post.toc]);

  const hasToc = post.toc.length > 0;
  const activeIndex = Math.max(
    0,
    post.toc.findIndex((item) => item.id === activeId)
  );

  return (
    <main className="page page-article">
      <div className="detail-layout">        <article className="detail">
          <button
            className="back-link"
            onClick={() => onNavigate("home")}
            type="button"
          >
            <ArrowLeftIcon />
            返回首页
          </button>

          <header className="detail__header">
            <h1 className="detail__title">{post.title}</h1>
            <div className="detail__meta">
              <span className="detail__date">{post.dateLabel}</span>
              <span className="detail__views">{post.readingTime}</span>
              {post.tags.map((tag) => (
                <span className="detail__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {hasToc ? <TocInline items={post.toc} /> : null}

          <MarkdownContent
            assetBasePath={post.assetBasePath}
            markdown={post.markdown}
          />

          <GiscusComments
            repo={GITHUB_REPO}
            term={post.slug}
            theme={theme}
          />
        </article>

        {hasToc ? (
          <aside className="detail-sidebar">
            <TocRail
              activeId={activeId}
              activeIndex={activeIndex}
              items={post.toc}
            />
          </aside>
        ) : null}
      </div>
    </main>
  );
}

function TocRail({
  activeId,
  activeIndex,
  items,
}: {
  activeId: string;
  activeIndex: number;
  items: TocItem[];
}) {
  const height = items.length * TOC_ROW_HEIGHT;
  const startY = TOC_ROW_HEIGHT / 2;
  const endY = startY + (items.length - 1) * TOC_ROW_HEIGHT;
  const progress = items.length > 1 ? activeIndex / (items.length - 1) : 1;

  return (
    <nav className="toc" aria-label="文章目录">
      <p className="toc__title">本页目录</p>
      <div className="toc__body">
        <svg
          aria-hidden="true"
          className="toc__rail"
          height={height}
          viewBox={`0 0 14 ${height}`}
          width="14"
        >
          {items.length > 1 ? (
            <path
              className="toc__track"
              d={`M${TOC_RAIL_X} ${startY} V ${endY}`}
            />
          ) : null}
          {items.length > 1 ? (
            <path
              className="toc__progress"
              d={`M${TOC_RAIL_X} ${startY} V ${endY}`}
              pathLength={1}
              style={
                {
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - progress,
                } as CSSProperties
              }
            />
          ) : null}
          {items.map((item, index) => (
            <circle
              className={`toc__node${
                index <= activeIndex ? " toc__node--covered" : ""
              }`}
              cx={TOC_RAIL_X}
              cy={startY + index * TOC_ROW_HEIGHT}
              key={item.id}
              r="3.25"
            />
          ))}
        </svg>

        <ol className="toc__list">
          {items.map((item) => (
            <li className={`toc__item toc__item--${item.level}`} key={item.id}>
              <a
                className={`toc__link${
                  item.id === activeId ? " toc__link--active" : ""
                }`}
                href={`#${item.id}`}
                title={item.text}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

function TocInline({ items }: { items: TocItem[] }) {
  return (
    <nav className="toc-inline" aria-label="文章目录">
      <details>
        <summary className="toc-inline__summary">
          <span>目录</span>
          <span className="toc-inline__count">{items.length}</span>
          <span className="toc-inline__chevron" aria-hidden="true">
            <ChevronIcon />
          </span>
        </summary>
        <ol className="toc-inline__list">
          {items.map((item) => (
            <li
              className={`toc-inline__item toc-inline__item--${item.level}`}
              key={item.id}
            >
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="14"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="14"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}
