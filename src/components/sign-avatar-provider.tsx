"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SignLanguageStudio } from "@/components/sign-language-studio";

type SignAvatarContextValue = {
  openDrawer: (presetId?: string) => void;
  closeDrawer: () => void;
};

const SignAvatarContext = createContext<SignAvatarContextValue | null>(null);

export function useSignAvatar(): SignAvatarContextValue {
  const value = useContext(SignAvatarContext);
  if (!value) {
    throw new Error("Sign avatar controls must sit inside SignAvatarProvider.");
  }
  return value;
}

export function SignAvatarButton({
  presetId,
  children,
  className,
}: {
  presetId?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { openDrawer } = useSignAvatar();
  return (
    <button type="button" className={className ?? "btn btn-secondary"} onClick={() => openDrawer(presetId)}>
      {children}
    </button>
  );
}

export function SignAvatarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [presetId, setPresetId] = useState("flood-alert");
  const closeRef = useRef<HTMLButtonElement>(null);

  const value = useMemo<SignAvatarContextValue>(
    () => ({
      openDrawer: (nextPreset?: string) => {
        if (nextPreset) setPresetId(nextPreset);
        setOpen(true);
      },
      closeDrawer: () => setOpen(false),
    }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <SignAvatarContext.Provider value={value}>
      {children}
      <button
        type="button"
        className="btn fixed bottom-4 right-4 z-30 shadow-none"
        aria-expanded={open}
        aria-controls="sign-avatar-drawer"
        onClick={() => setOpen((current) => !current)}
      >
        Sign avatar
      </button>
      {open ? (
        <div className="fixed inset-0 z-40">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Close sign avatar" onClick={() => setOpen(false)} />
          <div
            id="sign-avatar-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-drawer-title"
            className="absolute top-0 right-0 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-line bg-paper p-4"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="kicker">Accessibility</p>
                <h2 id="sign-drawer-title" className="font-serif text-2xl">
                  Sign avatar
                </h2>
              </div>
              <button ref={closeRef} type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <SignLanguageStudio key={presetId} mode="drawer" initialPresetId={presetId} />
            <Link href="/accessibility" className="mt-4 text-sm text-forest" onClick={() => setOpen(false)}>
              Open the full sign-language studio
            </Link>
          </div>
        </div>
      ) : null}
    </SignAvatarContext.Provider>
  );
}
