import React from 'react';
import { Check, Copy } from 'lucide-react';
import type { PageId } from '../data/content';
import { SERVER_CONFIG } from '../config/serverConfig';
import { AurasianzLogoMark, SocialIcon } from './Icons';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onCopyIp: () => void;
  copied: boolean;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'ranks', label: 'Ranks' },
  { id: 'store', label: 'Store' },
  { id: 'vote', label: 'Vote' },
  { id: 'rules', label: 'Rules' },
  { id: 'community', label: 'Community' },
];

export function Footer({ onNavigate, onCopyIp, copied }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080910]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <AurasianzLogoMark className="h-7 w-7" />
              <span className="font-display text-lg font-bold tracking-[0.08em] text-[#F4F4F8]">
                {SERVER_CONFIG.name}
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9B9FB4]">
              A Java Edition survival multiplayer realm designed for lasting builds,
              balanced player trade, and welcoming community events.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyIp}
                aria-label="Copy server IP address from footer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#10111B] px-3.5 py-2 font-mono text-xs text-[#F4F4F8] transition-colors hover:border-[#9565FF]/50"
              >
                <span>{SERVER_CONFIG.serverIp}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#35E6A1]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#9B9FB4]" />
                )}
              </button>
              <span className="text-xs text-[#9B9FB4]">
                {SERVER_CONFIG.isIpPlaceholder ? 'Placeholder address' : SERVER_CONFIG.edition}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#F4F4F8]">
              Explore
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="w-fit text-sm text-[#9B9FB4] transition-colors hover:text-white"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F4F4F8]">
              Connect
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#9B9FB4]">
              Social links are configurable placeholders until official channels launch.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              {SERVER_CONFIG.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (placeholder link)`}
                  title={`${social.label} · Placeholder link`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#10111B] text-[#9B9FB4] transition-colors hover:border-[#9565FF]/50 hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#9B9FB4] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SERVER_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Not an official Minecraft product. Not approved by or associated with Mojang AB or Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}
