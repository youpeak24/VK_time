import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

const LINKS = [
  {
    label: 'Instagram',
    url: import.meta.env.VITE_INSTAGRAM_URL,
    Icon: Instagram,
    color: 'bg-[linear-gradient(45deg,#f09433,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888)]',
  },
  { label: 'Facebook', url: import.meta.env.VITE_FACEBOOK_URL, Icon: Facebook, color: 'bg-[#1877F2]' },
];

/** Floating social links, stacked above the concierge chat button. A link with no URL set is hidden. */
export const SocialButtons: React.FC = () => (
  <div className="fixed right-5 sm:right-7 bottom-[5.5rem] sm:bottom-[5.75rem] z-[45] flex flex-col gap-3">
    {LINKS.filter((link) => link.url).map(({ label, url, Icon, color }) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`VK TIME on ${label} (opens in a new tab)`}
        title={label}
        className={`flex items-center justify-center w-12 h-12 rounded-full text-white shadow-luxe transition-transform hover:scale-110 active:scale-95 ${color}`}
      >
        <Icon className="w-5 h-5" />
      </a>
    ))}
  </div>
);
