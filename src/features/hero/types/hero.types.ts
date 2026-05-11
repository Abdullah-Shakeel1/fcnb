/**
 * Hero feature domain types
 * @module features/hero/types
 */

/**
 * YouTube Player instance interface
 */
export interface YouTubePlayer {
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
  getPlayerState(): number;
}

/**
 * YouTube PlayerState constants
 */
export enum PlayerState {
  UNSTARTED = -1,
  ENDED = 0,
  PLAYING = 1,
  PAUSED = 2,
  BUFFERING = 3,
  CUED = 5,
}

/**
 * YouTube API configuration
 */
export interface YouTubeConfig {
  readonly videoId: string;
  readonly playerVars: {
    readonly autoplay: 0 | 1;
    readonly mute: 0 | 1;
    readonly loop: 0 | 1;
    readonly playlist: string;
    readonly controls: 0 | 1;
    readonly showinfo: 0 | 1;
    readonly modestbranding: 0 | 1;
    readonly rel: 0 | 1;
    readonly iv_load_policy: 1 | 3;
    readonly enablejsapi: 0 | 1;
  };
}

/**
 * Props for the Hero component
 */
export interface HeroProps {
  readonly videoId?: string;
  readonly logoSrc?: string;
  readonly logoAlt?: string;
}

/**
 * Window extension for YouTube API
 * Note: These extend the existing declarations in the old Hero component
 */
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}
