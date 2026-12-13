import { useEffect, useState } from "react";
import { GitHubAvatar } from "./GitHubAvatar";
import {
  FALLBACK_PROFILE,
  loadGitHubProfile,
  type GitHubProfile,
} from "../lib/github";

const featuredProjects = [
  {
    name: "sexxion-blog",
    href: "https://github.com/codeusb/sexxion-blog",
    description: "这个博客本身。用来记录前端、浏览器和工程实践的学习过程。",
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

          <h1 className="about__title">
            写代码，做项目，也把过程认真记录下来。
          </h1>

          <div className="about__copy">
            <p>
              我是一名前端方向的开发者，目前主要关注浏览器机制、React
              应用架构，以及把复杂问题拆解清楚的表达方式。
            </p>
            <p>todo</p>
          </div>
        </header>

        <section className="about__section">
          <h2 className="about__section-title">项目</h2>
          <div className="about__cards">
            {featuredProjects.map((project) => (
              <a
                className="about-card"
                href={project.href}
                key={project.name}
                rel="noreferrer"
                target="_blank"
              >
                <strong>{project.name}</strong>
                <p>{project.description}</p>
              </a>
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
