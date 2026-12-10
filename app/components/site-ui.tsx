"use client";

import { useEffect, useState } from "react";

type ScrollButtonProps = {
  target: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function ScrollButton({ target, className = "", children, ariaLabel }: ScrollButtonProps) {
  function scrollToTarget() {
    const element = document.getElementById(target);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (target === "top") window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return <button type="button" className={className} onClick={scrollToTarget} aria-label={ariaLabel}>{children}</button>;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("vaghtnegar-site-theme");
    const initial = stored === "light" || stored === "dark"
      ? stored
      : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("vaghtnegar-site-theme", next);
    setTheme(next);
  }

  return <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`فعال‌کردن تم ${theme === "dark" ? "روشن" : "تیره"}`} aria-pressed={theme === "light"}>
    <span className="theme-toggle-icon" aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
    <span className="theme-toggle-label">حالت {theme === "dark" ? "روشن" : "تیره"}</span>
  </button>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 560);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <button type="button" className={`back-to-top ${visible ? "is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="بازگشت به بالای صفحه" aria-hidden={!visible} tabIndex={visible ? 0 : -1}>
    <span aria-hidden="true">↑</span><small>بالا</small>
  </button>;
}

export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
      return;
    }
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);
  return null;
}
