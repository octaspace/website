import DiscordIcon from "../../logos/discord";
import GithubIcon from "../../logos/github";
import InstagramIcon from "../../logos/instagram";
import MediumIcon from "../../logos/medium";
import RedditIcon from "../../logos/reddit";
import TelegramIcon from "../../logos/telegram";
import XIcon from "../../logos/x";
import YouTubeIcon from "../../logos/youtube";

// Export components, not instances.
// Each logo has a square viewBox centered on its artwork, padded so that all of
// them look the same size. Keep that when adding or replacing an icon.
export const SocialIcons = {
  x: XIcon,
  github: GithubIcon,
  reddit: RedditIcon,
  telegram: TelegramIcon,
  discord: DiscordIcon,
  medium: MediumIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
};
