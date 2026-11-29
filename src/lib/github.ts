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

const FALLBACK_PROFILE: GitHubProfile = {
  login: GITHUB_LOGIN,
  name: 'Sexxion',
  bio: 'Attention is all you need.',
  avatarUrl: `https://github.com/${GITHUB_LOGIN}.png?size=128`,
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
