export type GitHubProfile = {
  login: string
  name: string
  bio: string
  avatarUrl: string
  location: string
  followers?: number
  publicRepos?: number
}

const GITHUB_LOGIN = 'codeusb'

// 直接请求头像 CDN，省掉 github.com/codeusb.png 的一次 302 跳转
export const GITHUB_AVATAR_URL = 'https://avatars.githubusercontent.com/u/75412910?s=192'

export const FALLBACK_PROFILE: GitHubProfile = {
  login: GITHUB_LOGIN,
  name: 'Sexxion',
  bio: 'Attention is all you need.',
  avatarUrl: GITHUB_AVATAR_URL,
  location: 'HangZhou, China',
}

let profileRequest: Promise<GitHubProfile> | null = null

type GitHubUserResponse = {
  login: string
  name: string | null
  bio: string | null
  avatar_url: string
  location: string | null
  followers: number
  public_repos: number
}

export function loadGitHubProfile() {
  if (!profileRequest) {
    profileRequest = fetch(`https://api.github.com/users/${GITHUB_LOGIN}`)
      .then((response) =>
        response.ok ? (response.json() as Promise<GitHubUserResponse>) : null
      )
      .then((user) =>
        user
          ? {
              login: user.login,
              name: user.name ?? FALLBACK_PROFILE.name,
              bio: user.bio ?? FALLBACK_PROFILE.bio,
              avatarUrl: user.avatar_url,
              location: user.location ?? FALLBACK_PROFILE.location,
              followers: user.followers,
              publicRepos: user.public_repos,
            }
          : FALLBACK_PROFILE
      )
      .catch(() => FALLBACK_PROFILE)
  }

  return profileRequest
}
