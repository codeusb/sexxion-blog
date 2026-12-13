import { useEffect, useState } from "react";
import { GitHubAvatar } from "./GitHubAvatar";
import {
  FALLBACK_PROFILE,
  loadGitHubProfile,
  type GitHubProfile,
} from "../lib/github";

type FeaturedProject = {
  name: string;
  description: string;
  /** 仅公开仓库填写，私有仓库不展示 GitHub 入口 */
  repo?: string;
  /** 仅公开且有对外站点时填写；没有公开站点则不展示入口 */
  site?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    name: "gitfeed",
    description:
      "把单个 Git 仓库当作后端与数据库的个人 RSS 阅读器，零服务器成本。",
    repo: "https://github.com/codeusb/gitfeed",
    site: "https://gitfeed.pages.dev",
  },
  {
    name: "ding-doc-md",
    description:
      "钉钉文档转 Markdown 在线工具，粘贴内容即可整理为标准 Markdown。",
    repo: "https://github.com/codeusb/ding-doc-md",
    site: "https://ding-doc-md.pages.dev",
  },
  {
    name: "markdown-to-image",
    description:
      "浏览器侧边栏扩展与在线工作台，把 Markdown 一键排版导出为高清 PNG。",
    repo: "https://github.com/codeusb/markdown-to-image",
    site: "https://markdown-to-image-cqm.pages.dev",
  },
  {
    name: "vite-plugin-llm-friendly",
    description:
      "让 Vite 站点自动生成结构化 Markdown 与 /llms.txt 索引的构建插件。",
    repo: "https://github.com/codeusb/vite-plugin-llm-friendly",
    site: "https://vite-plugin-llm-friendly.pages.dev",
  },
  {
    name: "showtime",
    description:
      "《时代周刊》历史封面归档浏览，以及封面魔咒主题的量化回测工具。",
    // 仓库为私有，仅保留线上站点入口
    site: "https://showtime-covers.pages.dev",
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/codeusb" },
  // { label: 'X', href: 'https://x.com/yourname' },
];

type AboutPageProps = {
  onNavigateHome: () => void;
};

export function AboutPage({ onNavigateHome }: AboutPageProps) {
  const [profile, setProfile] = useState<GitHubProfile>(FALLBACK_PROFILE);

  useEffect(() => {
    let isActive = true;

    loadGitHubProfile().then((nextProfile) => {
      if (isActive) {
        setProfile(nextProfile);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  const profileMeta = [
    profile.location,
    profile.publicRepos != null ? `${profile.publicRepos} repos` : null,
    profile.followers != null ? `${profile.followers} followers` : null,
  ].filter(Boolean);

  return (
    <main className="page page-about">
      <div className="about">
        <button className="back-link" onClick={onNavigateHome} type="button">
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
          返回首页
        </button>

        <header className="about__header">
          <p className="about__eyebrow">About</p>

          <div className="about__profile">
            <GitHubAvatar className="about__avatar" src={profile.avatarUrl} />
            <div className="about__profile-body">
              <p className="about__name">
                {profile.name}
                <a
                  className="about__login"
                  href={`https://github.com/${profile.login}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  @{profile.login}
                </a>
              </p>
              <p className="about__bio">{profile.bio}</p>
              <p className="about__meta">{profileMeta.join(" · ")}</p>
            </div>
          </div>

          <div className="about__copy">
            <p>
              我是一名前端方向的开发者，目前主要关注浏览器机制、React
              应用架构，以及把复杂问题拆解清楚的表达方式。
            </p>
          </div>
        </header>

        <section className="about__section">
          <h2 className="about__section-title">项目</h2>
          <div className="about__cards">
            {featuredProjects.map((project) => (
              <article className="about-card" key={project.name}>
                <div className="about-card__head">
                  <strong>{project.name}</strong>
                  {project.site || project.repo ? (
                    <div className="about-card__links">
                      {project.site ? (
                        <a
                          aria-label={`${project.name} 网站`}
                          className="about-card__icon"
                          href={project.site}
                          rel="noreferrer"
                          target="_blank"
                          title="访问网站"
                        >
                          <GlobeIcon />
                        </a>
                      ) : null}
                      {project.repo ? (
                        <a
                          aria-label={`${project.name} 的 GitHub 仓库`}
                          className="about-card__icon"
                          href={project.repo}
                          rel="noreferrer"
                          target="_blank"
                          title="GitHub 仓库"
                        >
                          <GitHubIcon />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about__section">
          <h2 className="about__section-title">其他</h2>
          <div className="about__links" aria-label="social links">
            {socialLinks.map((link) => (
              <a
                className="about-link"
                href={link.href}
                key={link.label}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="17"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height="17"
      viewBox="0 0 16 16"
      width="17"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
