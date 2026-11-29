import { useEffect, useRef, useState } from "react";

type GitHubCommentsProps = {
  repo: string;
  term: string;
  theme: "light" | "dark";
};

type UtterancesEmbedProps = GitHubCommentsProps;

const UTTERANCES_ORIGIN = "https://utteranc.es";
const SLOW_LOAD_DELAY = 8000;

function getUtterancesTheme(theme: "light" | "dark") {
  return theme === "dark" ? "github-dark" : "github-light";
}

function UtterancesEmbed({ repo, term, theme }: UtterancesEmbedProps) {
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
        container.querySelector<HTMLIFrameElement>("iframe.utterances-frame");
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
    script.src = `${UTTERANCES_ORIGIN}/client.js`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("repo", repo);
    script.setAttribute("issue-term", term);
    script.setAttribute("theme", getUtterancesTheme(themeRef.current));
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
      "iframe.utterances-frame"
    );
    frame?.contentWindow?.postMessage(
      { type: "set-theme", theme: getUtterancesTheme(theme) },
      UTTERANCES_ORIGIN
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
              href={`https://github.com/${repo}/issues?q=${encodeURIComponent(term)}`}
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

export function GitHubComments({ repo, term, theme }: GitHubCommentsProps) {
  return (
    <section className="comments" aria-label="comments">
      <p className="comments-title">Comments</p>
      <UtterancesEmbed
        key={`${repo}/${term}`}
        repo={repo}
        term={term}
        theme={theme}
      />
    </section>
  );
}
