import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/store/icons";
import { socialProfiles, type SocialNetworkId } from "@/lib/site";

const socialIcons: Record<SocialNetworkId, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
};

type SocialFollowLinksProps = {
  className?: string;
};

export function SocialFollowLinks({ className }: SocialFollowLinksProps) {
  return (
    <ul className={className ?? "flex items-center gap-2"}>
      {socialProfiles.map((profile) => {
        const Icon = socialIcons[profile.id];
        return (
          <li key={profile.id}>
            <a
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ryker Scent on ${profile.name}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-brand-gold transition hover:border-brand-gold hover:bg-white/5 hover:text-brand-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
