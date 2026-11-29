import { useEffect, useRef } from "react";

type GitHubCommentsProps = {
  repo: string;
  term: string;
  theme: "light" | "dark";
};

const UTTERANCES_ORIGIN = "https://utteranc.es";

function getUtterancesTheme(theme: "light" | "dark") {
  return theme === "dark" ? "github-dark" : "github-light";
}

export function GitHubComments({ repo, term, theme }: GitHubCommentsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    container.innerHTML = "";

    const script = document.createElement("script");
    script.src = `${UTTERANCES_ORIGIN}/client.js`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("repo", repo);
    script.setAttribute("issue-term", term);
    script.setAttribute("theme", getUtterancesTheme(themeRef.current));
    container.appendChild(script);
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
    <section className="comments" aria-label="comments">
      <p className="comments-title">Comments</p>
      <div className="comments-embed" ref={containerRef} />
    </section>
  );
}
