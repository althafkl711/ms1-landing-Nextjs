import Image from "next/image";
import { CSSProperties, useEffect, useRef } from "react";
import { clients, temperatures } from "./graphics";
import { useLandingText } from "./language";

// The supplied chart runs from −30 to 50 °C.
const position = (temperature: number) => ((temperature + 30) / 80) * 100;

export function Chart() {
  const { t } = useLandingText();
  const chart = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = chart.current!;
    node.classList.add("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.remove("wait");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="chart"
      id="chart"
      role="list"
      ref={chart}
      aria-label={t("Typical storage temperatures")}
    >
      <div className="guides" aria-hidden="true">
        <div
          className="guide"
          style={{ left: position(0) + "%", "--c": "#7f8bb0" } as CSSProperties}
        >
          <span>{t("0 °C")}</span>
        </div>
        <div
          className="guide hot"
          style={{ left: position(45) + "%", "--c": "#42B8EA" } as CSSProperties}
        >
          <span>{t("Summer, 45 °C")}</span>
        </div>
      </div>
      {temperatures.map(({ name, min, max, kind, label }, i) => (
        <div className="row" role="listitem" key={name}>
          <b>{t(name)}</b>
          <div className="track">
            <div
              className={"bar " + kind}
              style={
                {
                  "--i": i,
                  left: position(min) + "%",
                  width: position(max) - position(min) + "%",
                } as CSSProperties
              }
            />
            <span className="val" style={{ left: position(max) + "%" }}>
              {t(label)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Clients() {
  const { t } = useLandingText();
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const logos = list.current!;
    const queue: Element[] = [];
    let timer = 0;
    function showNext() {
      queue.shift()!.classList.add("in");
      timer = queue.length ? window.setTimeout(showNext, 80) : 0;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            queue.push(entry.target);
            observer.unobserve(entry.target);
          }
        }
        if (queue.length && !timer) timer = window.setTimeout(showNext, 80);
      },
      { threshold: 0.35 },
    );
    logos.classList.add("onebyone");
    for (const logo of logos.children) observer.observe(logo);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <ul id="clients" ref={list}>
      {clients.map((name, i) => (
        <li key={name}>
          <Image
            unoptimized
            src={`/landing/assets/clients/${String(i + 1).padStart(2, "0")}.webp`}
            width="400"
            height="400"
            loading="lazy"
            alt={t(name)}
          />
        </li>
      ))}
    </ul>
  );
}
