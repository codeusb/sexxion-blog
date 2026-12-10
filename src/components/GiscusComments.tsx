import { useEffect, useRef, useState } from "react";

type GiscusCommentsProps = {
  repo: string;
  term: string;
  theme: "light" | "dark";
};

const GISCUS_ORIGIN = "https://giscus.app";
const GISCUS_REPO_ID = "R_kgDOSAfNVA";
const GISCUS_CATEGORY = "Announcements";
const GISCUS_CATEGORY_ID = "DIC_kwDOSAfNVM4DNJC0";
const SLOW_LOAD_DELAY = 8000;

function GiscusEmbed({ repo, term, theme }: GiscusCommentsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const [isReady, setIsReady] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let revealTimer = 0;
    let resizeObserver: ResizeObserver | null = null;

    const reveal = () => {
      window.clearTimeout(revealTimer);
      // 等 iframe 完成首次绘制再淡出骨架，避免中间出现空白
      revealTimer = window.setTimeout(() => setIsReady(true), 260);
    };

    const observer = new MutationObserver(() => {
      const frame =
        container.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
      if (!frame) {
        return;
      }

      observer.disconnect();

      resizeObserver = new ResizeObserver(() => {
        if (frame.offsetHeight >= 80) {
          resizeObserver?.disconnect();
          reveal();
        }
      });
      resizeObserver.observe(frame);

      frame.addEventListener(
        "load",
        () => {
          if (frame.offsetHeight >= 80) {
            reveal();
          }
        },
        { once: true }
      );
    });
    observer.observe(container, { childList: true, subtree: true });

    const script = document.createElement("script");
    script.src = `${GISCUS_ORIGIN}/client.js`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", repo);
    script.setAttribute("data-repo-id", GISCUS_REPO_ID);
    script.setAttribute("data-category", GISCUS_CATEGORY);
    script.setAttribute("data-category-id", GISCUS_CATEGORY_ID);
    script.setAttribute("data-mapping", "specific");
    script.setAttribute("data-term", term);
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-theme", themeRef.current);
    script.setAttribute("data-lang", "zh-CN");
    container.appendChild(script);

    const slowTimer = window.setTimeout(() => setIsSlow(true), SLOW_LOAD_DELAY);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      window.clearTimeout(revealTimer);
      window.clearTimeout(slowTimer);
      script.remove();
      container.innerHTML = "";
    };
  }, [repo, term]);

  useEffect(() => {
    const frame = containerRef.current?.querySelector<HTMLIFrameElement>(
      "iframe.giscus-frame"
    );
    frame?.contentWindow?.postMessage(
      { giscus: { setConfig: { theme } } },
      GISCUS_ORIGIN
    );
  }, [theme]);

  return (
    <div className="comments-body">
      <div
        aria-hidden={isReady}
        className={`comments-loading${isReady ? " comments-loading-done" : ""}`}
      >
        <span className="visually-hidden">正在加载评论</span>
        <span className="comments-skeleton comments-skeleton-meta" />
        <span className="comments-skeleton comments-skeleton-block" />
        {isSlow && !isReady ? (
          <p className="comments-loading-hint">
            评论加载较慢，可以
            <a
              href={`https://github.com/${repo}/discussions?discussions_q=${encodeURIComponent(term)}`}
              rel="noreferrer"
              target="_blank"
            >
              在 GitHub 上查看
            </a>
          </p>
        ) : null}
      </div>
      <div
        className={`comments-embed${isReady ? " comments-embed-ready" : ""}`}
        ref={containerRef}
      />
    </div>
  );
}

export function GiscusComments({ repo, term, theme }: GiscusCommentsProps) {
  return (
    <section className="comments" aria-label="comments">
      <p className="comments-title">Comments</p>
      <GiscusEmbed key={`${repo}/${term}`} repo={repo} term={term} theme={theme} />
    </section>
  );
}
