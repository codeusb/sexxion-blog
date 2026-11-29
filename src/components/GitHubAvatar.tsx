import { useState } from "react";

type GitHubAvatarProps = {
  className?: string;
  fallback: string;
  src: string;
};

export function GitHubAvatar({ className, fallback, src }: GitHubAvatarProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <span className={className ? `avatar ${className}` : "avatar"}>
      <span className="avatar-fallback" aria-hidden="true">
        {fallback}
      </span>
      <img
        alt=""
        className={`avatar-image${isLoaded ? " avatar-image-loaded" : ""}`}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        src={src}
      />
    </span>
  );
}
