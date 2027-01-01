import React from "react";
import { Instagram, Briefcase } from "lucide-react";
import { config as c } from "./config";

export function Developer() {
  const links = [
    [
      "Instagram",
      "https://www.instagram.com/vikasrathod_vr/",
      Instagram,
    ],
    [
      "Portfolio",
      "https://personal-portfolio-sooty-tau.vercel.app/",
      Briefcase,
    ],
  ] as const;

  return (
    <aside
      aria-label="Developer credit"
      className="dev px-5 pb-10 pt-8 text-center"
    >
      <div className="tilt dev-card mx-auto max-w-sm p-6">
        <div aria-hidden className="mono mx-auto font-serif">
          VR
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ivory">
          Designed &amp; Developed with ❤️ by Vikas Rathod
        </p>

        <div className="mt-5 flex justify-center gap-6">
          {links.map(([label, url, Icon]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Vikas Rathod on ${label}`}
              className="flex flex-col items-center gap-1 text-xs text-gold"
            >
              <span className="social">
                <Icon size={22} />
              </span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
