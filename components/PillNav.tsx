"use client";

import { useEffect, useMemo, useState } from "react";
import { Home, User, FolderGit2, Sparkles, Mail } from "lucide-react";

type Item = { id: string; label: string; Icon: React.ComponentType<{ size?: number }> };

export default function PillNav() {
  const items: Item[] = useMemo(
    () => [
      { id: "home", label: "Home", Icon: Home },
      { id: "about", label: "About", Icon: User },
      { id: "projects", label: "Projects", Icon: FolderGit2 },
      { id: "services", label: "Services", Icon: Sparkles },
      { id: "contact", label: "Contact", Icon: Mail },
    ],
    []
  );

  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = items
      .map((x) => document.getElementById(x.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // pick the most visible section
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (best?.target?.id) setActive(best.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5, 0.65] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [items]);

  return (
    <div className="pillNavWrap">
      <nav className="pillNav" aria-label="Primary">
        {items.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`pillItem ${active === id ? "pillItemActive" : ""}`}
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
