import Image from "next/image";
import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { useLandingText } from "./language";
import services from "./services.json";

type Service = (typeof services)[number];

export default function Services() {
  const { t } = useLandingText();
  const [job, setJob] = useState<Service | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (job && dialog.current) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [job]);

  return (
    <>
      <ul className="work" tabIndex={0} aria-label={t("MS1 services with photos")}>
        {services.map((service) => (
          <li key={service.name}>
            <Image unoptimized {...service.photo} alt={t(service.photo.alt)} loading="lazy" />
            <h4>
              <button type="button" aria-haspopup="dialog" onClick={() => setJob(service)}>
                {t(service.name)}
              </button>
            </h4>
            <p>{t(service.description)}</p>
          </li>
        ))}
      </ul>
      <dialog
        id="job"
        aria-labelledby="jobname"
        ref={dialog}
        onClose={() => setJob(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {job && (
          <>
            <button type="button" className="shut" onClick={() => dialog.current?.close()}>
              {t("Close")}
            </button>
            <Image unoptimized {...job.photo} loading="eager" alt={t(job.photo.alt)} />
            <div>
              <h3 id="jobname">{t(job.name)}</h3>
              <div className="body">
                <p>{t(job.description)}</p>
                {job.details.map(({ title, body }) => (
                  <Fragment key={title}>
                    <h4>{t(title)}</h4>
                    <p>{t(body)}</p>
                  </Fragment>
                ))}
                <p className="tag">{t(job.tag)}</p>
                <p>{t(job.more)}</p>
              </div>
              <p>
                <a className="btn" href="#contact" onClick={() => dialog.current?.close()}>
                  {t("Request a visit")}
                </a>
              </p>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
