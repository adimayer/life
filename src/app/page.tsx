"use client";

import { useEffect, useMemo, useState } from "react";

const metrics = [
  { label: "Deploy speed", value: "2.4s" },
  { label: "Lighthouse", value: "99" },
  { label: "Uptime", value: "99.9%" },
];

const features = [
  "Realtime interaction",
  "Responsive layouts",
  "Motion-rich UI",
  "Dark mode ready",
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % features.length),
      2200,
    );

    return () => window.clearInterval(timer);
  }, []);

  const orbitItems = useMemo(
    () => ["Next.js", "React", "Tailwind", "Motion", "Dark UI", "Fast UX"],
    [],
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f4ee] text-[#171412] transition-colors duration-500 dark:bg-[#090b10] dark:text-[#f7f2e9]">
      <div className="absolute inset-0 -z-0">
        <div className="absolute left-[8%] top-[12%] h-56 w-56 rounded-full bg-[#17bebb]/20 blur-3xl dark:bg-[#17bebb]/25" />
        <div className="absolute bottom-[8%] right-[10%] h-72 w-72 rounded-full bg-[#f45d48]/20 blur-3xl dark:bg-[#f45d48]/25" />
        <div className="grid-overlay absolute inset-0 opacity-50 dark:opacity-30" />
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between gap-4 rounded-full border border-[#171412]/10 bg-white/55 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
          <a className="flex items-center gap-3" href="#">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171412] text-sm font-black text-white dark:bg-[#f7f2e9] dark:text-[#090b10]">
              B
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.22em]">
              Bert Web
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full bg-[#171412]/5 p-1 text-sm dark:bg-white/10 md:flex">
            {["Studio", "Systems", "Launch"].map((item) => (
              <a
                className="rounded-full px-4 py-2 text-[#514a43] transition hover:bg-white hover:text-[#171412] dark:text-[#cfc7ba] dark:hover:bg-white/10 dark:hover:text-white"
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            aria-label="Toggle dark mode"
            className="relative h-10 w-20 rounded-full border border-[#171412]/10 bg-[#171412] p-1 transition dark:border-white/15 dark:bg-white"
            onClick={() => setDark((value) => !value)}
            type="button"
          >
            <span
              className={`absolute top-1 grid h-8 w-8 place-items-center rounded-full bg-white text-sm shadow-lg transition-all duration-300 dark:bg-[#090b10] ${
                dark ? "left-11" : "left-1"
              }`}
            >
              {dark ? "●" : "○"}
            </span>
          </button>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr] lg:py-16">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-[#171412]/10 bg-white/60 px-4 py-2 text-sm font-medium text-[#514a43] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-[#cfc7ba]">
              Interactive Next.js site starter
            </p>
            <h1 className="max-w-4xl text-balance text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">
              Build a sharper web presence in motion.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#514a43] dark:text-[#cfc7ba]">
              A polished React and Tailwind homepage with animated visuals,
              responsive structure, and a dark mode switch wired into the UI.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-full bg-[#17bebb] px-6 py-3 text-center font-bold text-[#061011] shadow-[0_18px_50px_rgba(23,190,187,0.35)] transition hover:-translate-y-0.5 hover:bg-[#20d6d2]"
                href="#launch"
              >
                Start exploring
              </a>
              <a
                className="rounded-full border border-[#171412]/15 bg-white/60 px-6 py-3 text-center font-bold text-[#171412] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                href="#studio"
              >
                View workflow
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <div
                  className="rounded-lg border border-[#171412]/10 bg-white/55 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
                  key={metric.label}
                >
                  <p className="text-2xl font-black">{metric.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6d645c] dark:text-[#aaa195]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto grid aspect-square w-full max-w-[560px] place-items-center">
            <div className="pulse-ring absolute h-[88%] w-[88%] rounded-full border border-[#171412]/10 dark:border-white/10" />
            <div className="pulse-ring animation-delay-2 absolute h-[68%] w-[68%] rounded-full border border-[#171412]/10 dark:border-white/10" />
            <div className="orbit absolute h-full w-full rounded-full">
              {orbitItems.map((item, index) => (
                <span
                  className="orbit-chip absolute left-1/2 top-1/2 rounded-full border border-[#171412]/10 bg-white/75 px-3 py-2 text-xs font-bold shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/10"
                  key={item}
                  style={
                    {
                      "--angle": `${index * 60}deg`,
                      "--radius": "43%",
                    } as React.CSSProperties
                  }
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="relative grid h-[62%] w-[62%] place-items-center rounded-full border border-[#171412]/10 bg-white/70 p-6 text-center shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#f45d48]">
                  Live focus
                </p>
                <p className="mt-3 text-3xl font-black sm:text-4xl">
                  {features[active]}
                </p>
                <div className="mt-6 flex justify-center gap-2">
                  {features.map((feature, index) => (
                    <button
                      aria-label={`Show ${feature}`}
                      className={`h-2.5 rounded-full transition-all ${
                        active === index
                          ? "w-9 bg-[#17bebb]"
                          : "w-2.5 bg-[#171412]/20 dark:bg-white/25"
                      }`}
                      key={feature}
                      onClick={() => setActive(index)}
                      type="button"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <section
          className="grid gap-4 pb-8 md:grid-cols-3"
          id="studio"
          aria-label="Homepage highlights"
        >
          {[
            ["Design system", "Tailwind utilities power a crisp visual rhythm."],
            ["App router", "Built on the modern Next.js application model."],
            ["Interactive state", "Client-side controls keep the page responsive."],
          ].map(([title, body]) => (
            <article
              className="rounded-lg border border-[#171412]/10 bg-white/55 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5"
              key={title}
            >
              <h2 className="text-lg font-black">{title}</h2>
              <p className="mt-2 leading-7 text-[#514a43] dark:text-[#cfc7ba]">
                {body}
              </p>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
