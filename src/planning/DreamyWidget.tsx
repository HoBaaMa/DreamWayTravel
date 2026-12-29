import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useCompare } from "../compare/useCompare";
import { start } from "./conversation";
import { useLocale } from "../i18n/locale";
import Action from "./Controls";
import { Mark } from "./DreamyIdentity";

const ChatPanel = lazy(() => import("./DreamyChatPanel"));

// Once revealed, the widget lives with the shared layout rather than a route.
function useDiscovery() {
  const [visible, reveal] = useState(false);
  useEffect(() => {
    if (visible) return;
    let frame = 0;
    function measure() {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (distance > 0 && window.scrollY / distance >= 0.1) reveal(true);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    // On a page too short to scroll, wait for a deliberate attempt to browse down.
    function shortPage() {
      if (document.documentElement.scrollHeight <= window.innerHeight) reveal(true);
    }
    function wheel(e: WheelEvent) {
      if (e.deltaY > 0) shortPage();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "PageDown" || e.key === "End") shortPage();
    }
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    window.addEventListener("wheel", wheel, options);
    window.addEventListener("keydown", key, options);
    schedule();
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, [visible]);
  return visible;
}

export default function DreamyWidget() {
  const visible = useDiscovery();
  const [mode, change] = useState<"initial" | "open" | "collapsed">("initial");
  const { locale } = useLocale();
  const [conversation, setConversation] = useState(() => ({ ...start, lang: locale }));
  // Follow the site language when the visitor switches it.
  useEffect(() => setConversation((c) => (c.lang === locale ? c : { ...c, lang: locale })), [locale]);
  const panel = useRef<HTMLDialogElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const { ids } = useCompare();
  const { lang } = conversation,
    en = lang === "en",
    open = mode === "open";
  const name = en ? "Ask Dreamy" : "اسأل دريمي";
  function dismiss() {
    change("collapsed");
  }
  useLayoutEffect(() => {
    const dialog = panel.current;
    if (!dialog) return;
    if (!open) {
      if (dialog.open) {
        dialog.close();
        launch.current?.focus({ preventScroll: true });
      }
      return;
    }
    const mobile = matchMedia("(max-width: 40rem)");
    const viewport = window.visualViewport;
    function fit() {
      if (!viewport) return;
      dialog?.style.setProperty("--visible-height", `${viewport.height}px`);
      dialog?.style.setProperty(
        "--keyboard",
        `${Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height)}px`,
      );
    }
    function display() {
      if (!dialog) return;
      if (dialog.open) dialog.close();
      if (mobile.matches) dialog.showModal();
      else dialog.show();
      dialog.focus({ preventScroll: true });
    }
    fit();
    display();
    mobile.addEventListener("change", display);
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      mobile.removeEventListener("change", display);
    };
  }, [open]);
  if (!visible) return null;
  return (
    <div className="dreamy" lang={lang} dir={en ? "ltr" : "rtl"}>
      <Action
        ref={launch}
        hidden={open}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="dreamy-panel"
        aria-label={name}
        title={name}
        onClick={() => change("open")}
        className={`dreamy-launch press fixed z-30 rounded-full border-2 border-white bg-ocean shadow-xl shadow-ocean-deep/35 transition-transform motion-safe:hover:-translate-y-1 ${mode === "initial" ? "animate-rise" : ""}`}
        data-comparing={!!ids.length}
      >
        <Mark />
      </Action>
      <dialog
        id="dreamy-panel"
        className="fixed z-40 m-0 overflow-hidden rounded-3xl bg-white text-charcoal shadow-2xl shadow-ocean-deep/30 ring-1 ring-sand/60 backdrop:bg-ocean-deep/35 open:flex open:flex-col open:animate-fade"
        ref={panel}
        aria-labelledby="dreamy-title"
        onCancel={(e) => {
          // The booking drawer handles its own Escape/cancel event.
          if (e.target !== e.currentTarget) return;
          e.preventDefault();
          dismiss();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !e.currentTarget.querySelector("dialog[open]")) {
            e.preventDefault();
            dismiss();
          }
        }}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && (e.target as Element).closest("a[href]"))
            dismiss();
        }}
      >
        {mode !== "initial" && (
          <Suspense
            fallback={
              <span role="status" className="m-auto">
                <Mark />
              </span>
            }
          >
            <ChatPanel open={open} s={conversation} set={setConversation} dismiss={dismiss} />
          </Suspense>
        )}
      </dialog>
    </div>
  );
}
