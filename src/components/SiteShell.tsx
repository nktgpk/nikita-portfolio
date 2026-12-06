
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [hydrated, setHydrated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastScrollY = useRef(0);

  const isHomePage = pathname === "/";

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("portfolio-theme", theme);
    }
  }, [theme, hydrated]);

  // Homepage: special vertical swipes for the video feed
  useEffect(() => {
    if (!isHomePage) return;

    function handleTouchStart(event: TouchEvent) {
      const touch = event.touches[0];

      touchStart.current = {
        x: touch.clientX,
        y: touch.clientY,
      };
    }

    function handleTouchEnd(event: TouchEvent) {
      if (!touchStart.current) return;

      const touch = event.changedTouches[0];
      const differenceY = touchStart.current.y - touch.clientY;
      const differenceX = touchStart.current.x - touch.clientX;

      touchStart.current = null;

      if (Math.abs(differenceY) < 45) return;
      if (Math.abs(differenceX) > Math.abs(differenceY)) return;

      const direction = differenceY > 0 ? "up" : "down";

      setMenuOpen(direction === "down");

      window.dispatchEvent(
        new CustomEvent("portfolio:feed-swipe", {
          detail: { direction },
        })
      );
    }

    window.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    window.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isHomePage]);

 // Content pages: header scrolls naturally with the page
useEffect(() => {
  if (!isHomePage) {
    setHeaderVisible(true);
  }
}, [isHomePage]);
  return (
    <div
     className={`site-shell ${isHomePage ? "home-page" : "content-page"} ${theme} ${
  menuOpen ? "mobile-menu-open" : "mobile-menu-closed"
} ${headerVisible ? "header-visible" : "header-hidden"}`}
    >
      <header className="site-header">
        <Link href="/" className="logo">
          Nikita Gapko
        </Link>

        <div className="mobile-menu">
          <button
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className="main-navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <button
        className="theme-toggle"
        onClick={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </div>
  );
}
