import { useState } from "react";

type GitHubAvatarProps = {
  className?: string;
  src: string;
};

export function GitHubAvatar({ className, src }: GitHubAvatarProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <span className={className ? `avatar ${className}` : "avatar"}>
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
