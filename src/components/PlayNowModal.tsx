import React, { useEffect } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SERVER_CONFIG } from '../config/serverConfig';

interface PlayNowModalProps {
  open: boolean;
  onClose: () => void;
  onCopyIp: () => void;
  copied: boolean;
  onGoRules: () => void;
}

export function PlayNowModal({
  open,
  onClose,
  onCopyIp,
  copied,
  onGoRules,
}: PlayNowModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="play-now-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080910]/80 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#10111B] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close join instructions"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#9B9FB4] transition-colors hover:border-white/25 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium text-[#35E6A1]">{SERVER_CONFIG.edition}</p>
        <h2
          id="play-now-modal-title"
          className="mt-1.5 font-display text-2xl font-bold text-white"
        >
          Join {SERVER_CONFIG.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
          Add the server address below inside Minecraft Java Edition Multiplayer.
          {SERVER_CONFIG.isIpPlaceholder &&
            ' This address is currently a configurable placeholder until launch.'}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#080910] p-3.5">
          <div className="min-w-0">
            <p className="text-xs text-[#9B9FB4]">Server Address</p>
            <p className="truncate font-mono text-base font-semibold text-white">
              {SERVER_CONFIG.serverIp}
            </p>
          </div>
          <button
            type="button"
            onClick={onCopyIp}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#9565FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#824EFF]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy IP
              </>
            )}
          </button>
        </div>

        <ol className="mt-6 space-y-3 text-sm text-[#D2D5E6]">
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-[#9565FF] pt-0.5">01</span>
            <span>Open Minecraft Java Edition (target version 1.21.x, confirm at launch).</span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-[#9565FF] pt-0.5">02</span>
            <span>Select Multiplayer, choose Add Server, and paste the server address.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-[#9565FF] pt-0.5">03</span>
            <span>Read the server rules before claiming land and starting your build.</span>
          </li>
        </ol>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoRules();
            }}
            className="text-sm font-medium text-[#35E6A1] transition-colors hover:text-white"
          >
            Review Server Rules
          </button>
          <a
            href={SERVER_CONFIG.discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#9565FF]/60"
          >
            Join Discord (Placeholder)
          </a>
        </div>
      </div>
    </div>
  );
}
