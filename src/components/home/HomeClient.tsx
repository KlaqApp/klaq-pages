"use client";

import { useEffect } from "react";
import { LOCALE_STORAGE_KEY, type Locale } from "@/i18n/config";
import { createStory } from "./pile/story.js";

// Plain <a>: each locale is its own document. The explicit choice beats the browser-language redirect.
export function HomeLanguage({ href, target, hrefLang, label }: { href: string; target: Locale; hrefLang: string; label: string }) {
  return (
    <a
      className="lang"
      href={href}
      hrefLang={hrefLang}
      lang={hrefLang}
      onClick={() => {
        try {
          localStorage.setItem(LOCALE_STORAGE_KEY, target);
        } catch {}
      }}
    >
      {label}
    </a>
  );
}

let started = false;

/** Menu, beta dialog and scroll text work right away; the 3D pile (three.js + Rapier) loads after them. */
export function HomeClient() {
  useEffect(() => {
    if (started) return;
    started = true;
    const root = document.documentElement;

    const bar = document.querySelector<HTMLElement>(".nav")!;
    const after = document.querySelector<HTMLElement>(".after")!;
    const scenes = [...document.querySelectorAll<HTMLElement>(".scene")];
    const story = createStory(scenes);
    const onScroll = () => {
      const away = after.getBoundingClientRect().top < innerHeight - 40;
      bar.classList.toggle("away", away);
      bar.inert = away;
      if (root.dataset.pile === "ready") return; // the 3D loop takes over from here
      const { t } = story.read();
      const i = Math.round(t);
      story.paint(Math.abs(t - i) < 0.3 ? i : -1);
      root.dataset.context = scenes[i].dataset.ctx;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const beta = document.getElementById("beta") as HTMLDialogElement;
    document.querySelectorAll('a[href="#beta"]').forEach((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        beta.showModal();
      }),
    );
    if (location.hash === "#beta" && !beta.open) beta.showModal(); // shared link
    beta.querySelector("[data-close-beta]")!.addEventListener("click", () => beta.close());
    beta.addEventListener("pointerdown", (e) => {
      const r = beta.getBoundingClientRect();
      if (e.target === beta && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) beta.close();
    });

    import("./pile/main.js").then((m) => m.startPile()).catch(() => root.classList.add("sem-3d"));
  }, []);
  return null;
}
