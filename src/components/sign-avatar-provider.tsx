"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ViewTransition,
} from "react";
import Link from "next/link";
import { ArrowRight, Hand, X } from "lucide-react";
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
    <button type="button" className={className ?? "btn btn-ghost"} onClick={() => openDrawer(presetId)}>
      <Hand size={18} aria-hidden="true" />
      {children}
    </button>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function SignAvatarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [presetId, setPresetId] = useState("flood-alert");
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Opening and closing run as transitions so the drawer can slide (see ::view-transition rules).
  const value = useMemo<SignAvatarContextValue>(
    () => ({
      openDrawer: (nextPreset?: string) => {
        startTransition(() => {
          if (nextPreset) setPresetId(nextPreset);
          setOpen(true);
        });
      },
      closeDrawer: () => startTransition(() => setOpen(false)),
    }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        startTransition(() => setOpen(false));
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  return (
    <SignAvatarContext.Provider value={value}>
      {children}
      <button
        type="button"
        className="fab"
        aria-expanded={open}
        aria-controls="sign-avatar-drawer"
        onClick={() => startTransition(() => setOpen((current) => !current))}
      >
        <Hand size={20} aria-hidden="true" />
        <span>Sign avatar</span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50">
          <ViewTransition enter="scrim-enter" exit="scrim-exit" default="none">
            <button
              type="button"
              tabIndex={-1}
              className="absolute inset-0 cursor-default border-0 bg-night/65"
              aria-label="Close sign avatar"
              onClick={value.closeDrawer}
            />
          </ViewTransition>
          <ViewTransition enter="drawer-enter" exit="drawer-exit" default="none">
            <div
              ref={dialogRef}
              id="sign-avatar-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="sign-drawer-title"
              className="on-light absolute top-0 right-0 flex h-full w-full max-w-lg flex-col overflow-y-auto overscroll-contain bg-paper p-5 shadow-[-24px_0_60px_-20px_rgba(0,0,0,0.5)] sm:p-6"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <p className="kicker">Accessibility</p>
                  <h2 id="sign-drawer-title" className="h-sub mt-2">
                    Sign avatar
                  </h2>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="icon-btn"
                  aria-label="Close sign avatar"
                  onClick={value.closeDrawer}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <SignLanguageStudio key={presetId} mode="drawer" initialPresetId={presetId} />
              <Link href="/accessibility" className="link-arrow mt-6 self-start" onClick={value.closeDrawer}>
                Open the full sign-language studio
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </ViewTransition>
        </div>
      ) : null}
    </SignAvatarContext.Provider>
  );
}
