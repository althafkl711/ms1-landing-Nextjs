import Image from "next/image";
import { useLayoutEffect } from "react";
import { startOpening } from "./opening";
import { useLandingText } from "./language";

export default function Journey() {
  const { t } = useLandingText();
  useLayoutEffect(startOpening, []);
  return (
    <div id="journey">
      <div className="stage">
        <video
          id="reel"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/landing/assets/opening/workshop.jpg"
          src="/landing/assets/opening/workshop.mp4"
          aria-hidden="true"
          tabIndex={-1}
        ></video>
        <video
          id="truck"
          muted
          loop
          playsInline
          preload="none"
          poster="/landing/assets/opening/road.jpg"
          src="/landing/assets/opening/road.mp4"
          aria-hidden="true"
          tabIndex={-1}
        ></video>
        <video
          id="express"
          muted
          loop
          playsInline
          preload="none"
          poster="/landing/assets/opening/express.jpg"
          src="/landing/assets/opening/express.mp4"
          aria-hidden="true"
          tabIndex={-1}
        ></video>
        <div
          id="world"
          role="img"
          aria-label={t(
            "Film: MS1 technicians cut and prepare insulated panels in the workshop. Scrolling moves on to a film of a white refrigerated truck beside the road, then of MS1 technicians repairing refrigeration units and trucks.",
          )}
        ></div>
        <nav id="stops" aria-label={t("Opening scenes")}>
          <a href="#store">
            <span>{t("Truck boxes")}</span>
          </a>
          <a href="#road">
            <span>{t("On the road")}</span>
          </a>
          <a href="#shop">
            <span>{t("MS1 Express")}</span>
          </a>
        </nav>
      </div>
      <section className="hero" id="top" data-stop="">
        <div className="hero-text">
          <h1>{t("Smart refrigeration, stronger logistics")}</h1>
          <p>
            {t(
              "MS1 installs and maintains reefer units, builds insulated truck boxes and insulates vans across Saudi Arabia.",
            )}
          </p>
          <p className="acts">
            <a className="btn" href="#contact">
              {t("Request a visit")}
            </a>
            <a className="btn line" href="#store">
              {t("See how we build")}
            </a>
          </p>
        </div>
        <Image
          unoptimized
          loading="eager"
          className="scene"
          src="/landing/assets/hero-scene.jpg"
          width="1600"
          height="900"
          alt={t(
            "An MS1 technician cutting an insulated panel in the workshop, with sparks flying.",
          )}
        />
      </section>
      <section className="stop" id="store" data-stop="">
        <div>
          <p className="deg">12+</p>
          <h2>{t("Years of reefer work, under one roof")}</h2>
          <p>
            {t(
              "Insulated truck boxes, new and refurbished reefer units and van insulation, handled by one MS1 team from first inspection to final handover.",
            )}
          </p>
        </div>
      </section>
      <section className="stop" id="road" data-stop="">
        <div>
          <p className="deg">24×7</p>
          <h2>{t("Protect the load, keep the fleet moving")}</h2>
          <p>
            {t(
              "MS1 services more than 10,000 refrigerated trucks every year, with 24×7 emergency response for loaded trucks.",
            )}
          </p>
        </div>
      </section>
      <section className="stop" id="shop" data-stop="">
        <div>
          <p className="deg">EXPRESS</p>
          <h2>{t("Expert care, reliable cooling")}</h2>
          <p>
            {t(
              "MS1 Express is a convenient local service centre for truck and van operators: reefer care, van chillers, cabin AC and minor box repairs.",
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
