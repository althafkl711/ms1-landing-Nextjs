import Image from "next/image";
import { useLandingText } from "./language";
import Film from "./Film";
import Services from "./Services";
import { Chart, Clients } from "./Infographics";
import VisitForm from "./VisitForm";
export default function Sections() {
  const { t, whatsapp } = useLandingText();
  return (
    <>
      <section className="wrap" id="sectors">
        <div className="intro">
          <h2>{t("Who we keep cold for")}</h2>
          <p>
            {t(
              "MS1 partners with organizations across critical cold-chain sectors that demand reliable temperature control.",
            )}
          </p>
        </div>
        <ul className="cards">
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/food.jpg"
              width="1091"
              height="1200"
              loading="lazy"
              alt={t("A small truck loaded with crates of fresh tomatoes at a wholesale market.")}
            />
            <div>
              <h3>{t("Food and beverage distributors")}</h3>
              <p>
                {t(
                  "Reefer service and preventive maintenance, organized around vehicle usage and cargo priorities.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/pharma.jpg"
              width="1091"
              height="1200"
              loading="lazy"
              alt={t("Glass medicine vials and a syringe on a blue surface.")}
            />
            <div>
              <h3>{t("Pharmaceutical logistics")}</h3>
              <p>
                {t(
                  "Leak checks and operating verification after repairs, supported by traceable service records.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/hypermarket.jpg"
              width="810"
              height="891"
              loading="lazy"
              alt={t("Long aisles of full shelves in a large hypermarket, seen from above.")}
            />
            <div>
              <h3>{t("Hypermarkets and retail chains")}</h3>
              <p>
                {t(
                  "Maintenance contract options based on unit condition, operating requirements and fleet size.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/transport.jpg"
              width="1100"
              height="1210"
              loading="lazy"
              alt={t(
                "A blue heavy truck with a white box body in the desert, a palm tree behind it.",
              )}
            />
            <div>
              <h3>{t("National transport operators")}</h3>
              <p>
                {t(
                  "Service for Thermo King and Carrier trailer systems that need stable temperature control over longer transport cycles.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/frozen-food.jpg"
              width="970"
              height="1067"
              loading="lazy"
              alt={t("Frozen diced carrots, peas and sweetcorn, seen close up.")}
            />
            <div>
              <h3>{t("Frozen food brands")}</h3>
              <p>
                {t(
                  "Insulated truck boxes, with panels, doors, flooring and reefer mounting specified for the cargo.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stock/catering.jpg"
              width="1200"
              height="800"
              loading="lazy"
              alt={t("A row of steel catering trays filled with hot food at a buffet.")}
            />
            <div>
              <h3>{t("Catering and hospitality groups")}</h3>
              <p>
                {t(
                  "Van cargo spaces converted into insulated compartments with fiberglass finishing, and cooling where the project includes it.",
                )}
              </p>
            </div>
          </li>
        </ul>
      </section>
      <section className="wrap" id="services">
        <div className="intro">
          <h2>{t("Complete cold-chain solutions under one roof")}</h2>
          <p>
            {t(
              "Insulated truck boxes, new and refurbished reefer units and van insulation, handled by one MS1 team from first inspection to final handover.",
            )}
          </p>
        </div>
        <Services />
      </section>
      <section className="wrap" id="action">
        <h2>
          {t("See")} <span className="ms1">MS1</span> {t("at work")}
        </h2>
        <Film />
        <ul className="cards three">
          <li>
            <Image
              unoptimized
              src="/landing/assets/photos/mobile-service.jpg"
              width="988"
              height="494"
              loading="lazy"
              alt={t(
                "An MS1 service van with its tools open beside a refrigerated truck and trailer.",
              )}
            />
            <div>
              <h3>{t("Mobile reefer service")}</h3>
              <p>
                {t(
                  "We bring the workshop to your fleet. Reefer truck and trailer servicing in Jeddah, by appointment.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/photos/cabin-ac.jpg"
              width="1100"
              height="733"
              loading="lazy"
              alt={t(
                "An MS1 technician checking the air conditioning of a white Isuzu truck with gauges.",
              )}
            />
            <div>
              <h3>
                <span className="ms1">{t("MS1 Express")}</span>
              </h3>
              <p>
                {t(
                  "MS1 Express is a convenient local service centre for truck and van operators: reefer care, van chillers, cabin AC and minor box repairs.",
                )}
              </p>
            </div>
          </li>
          <li>
            <Image
              unoptimized
              src="/landing/assets/stills/app.jpg"
              width="1070"
              height="713"
              loading="lazy"
              alt={t("A technician entering job details on a tablet.")}
            />
            <div>
              <h3>{t("Garage management app")}</h3>
              <p>
                {t(
                  "MS1’s own garage management app keeps job cards, inspection and QC checklists, estimates, invoices and repair history in one organized workflow.",
                )}
              </p>
            </div>
          </li>
        </ul>
      </section>
      <section className="wrap" id="about">
        <div className="about">
          <h2>
            {t("Why")} <span className="ms1">MS1</span>
            {t("?")}
          </h2>
          <div className="words">
            <p>
              {t(
                "MS1 began in Jeddah and has grown into a multi-branch company trusted by hundreds of customers across the Kingdom. We combine refrigeration expertise, in-house fabrication and organized workshop management.",
              )}
            </p>
            <p>
              {t(
                "Our technicians are trained on all major refrigeration brands, including Thermo King, Carrier, Dongin Thermo and Hwasung.",
              )}
            </p>
          </div>
          <ul className="facts">
            <li>
              <b>12+</b> {t("years of experience")}
            </li>
            <li>
              <b>10,000+</b> {t("refrigerated trucks serviced every year")}
            </li>
            <li>
              <b>24×7</b> {t("emergency service")}
            </li>
          </ul>
        </div>
        <div className="aims">
          <figure>
            <Image
              unoptimized
              src="/landing/assets/photos/vision.jpg"
              width="1200"
              height="800"
              loading="lazy"
              alt={t("An MS1 technician finishing an insulation panel by hand.")}
            />
            <figcaption>
              <h3>{t("Our vision")}</h3>
              <p>
                {t(
                  "To be the trusted partner in cold-chain engineering, protecting temperature-sensitive goods and enabling dependable logistics through quality, innovation and lasting relationships.",
                )}
              </p>
            </figcaption>
          </figure>
          <figure>
            <Image
              unoptimized
              src="/landing/assets/photos/mission.jpg"
              width="1086"
              height="724"
              loading="lazy"
              alt={t(
                "An MS1 technician servicing a white refrigerated truck with its cab tilted forward.",
              )}
            />
            <figcaption>
              <h3>{t("Our mission")}</h3>
              <p>
                {t(
                  "To empower the cold-chain and logistics industry with reliable, high-performance temperature control solutions. We are committed to minimizing downtime, maintaining standardized service quality across all branches, offering affordable maintenance solutions for SMEs, and providing scalable support for enterprise customers.",
                )}
              </p>
            </figcaption>
          </figure>
        </div>
        <h3>{t("The principles that guide how we work")}</h3>
        <ul className="values">
          <li>
            <h4>{t("Quality and safety")}</h4>
            <p>
              {t(
                "Disciplined methods, suitable materials and safe practices, with the completed work checked before handover.",
              )}
            </p>
          </li>
          <li>
            <h4>{t("Integrity and transparency")}</h4>
            <p>
              {t(
                "We explain findings, scope, costs and terms clearly, and get your approval for changes.",
              )}
            </p>
          </li>
          <li>
            <h4>{t("Ownership and accountability")}</h4>
            <p>
              {t(
                "We take responsibility for each job, follow through and raise concerns promptly.",
              )}
            </p>
          </li>
          <li>
            <h4>{t("Customer commitment")}</h4>
            <p>
              {t(
                "We understand cargo, vehicle and fleet priorities, and work to reduce disruption.",
              )}
            </p>
          </li>
          <li>
            <h4>{t("People and improvement")}</h4>
            <p>
              {t(
                "We build skills through training, teamwork and feedback, and keep improving our methods.",
              )}
            </p>
          </li>
          <li>
            <h4>{t("Responsible use of resources")}</h4>
            <p>
              {t(
                "We repair and refurbish where practical, and handle materials and refrigerants responsibly.",
              )}
            </p>
          </li>
        </ul>
      </section>
      <section className="temps" id="temperatures">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>{t("The care behind every degree")}</h2>
              <p>
                {t(
                  "Behind every reliable refrigeration system is work that deserves care. At MS1, we take time to understand the problem, assess the equipment and choose work that suits the customer’s operation.",
                )}
              </p>
              <p>
                {t(
                  "From reefer service to refrigerated bodies and van insulation, the details matter: component condition, fit, sealing and finishing. Our approach brings together skilled workmanship, careful checks and clear, honest explanations.",
                )}
              </p>
            </div>
            <figure>
              <Image
                unoptimized
                src="/landing/assets/photos/workmanship.jpg"
                width="1200"
                height="800"
                loading="lazy"
                alt={t(
                  "MS1 technician in a blue helmet repairing a truck reefer unit, with a second technician working behind.",
                )}
              />
              <figcaption>{t("Our people. Our workmanship.")}</figcaption>
            </figure>
            <p>
              {t(
                "Each cargo has its own temperature. We match the unit, body and insulation to the vehicle, the cargo and the temperature it needs.",
              )}
            </p>
          </div>
          <Chart />
          <p className="small">
            {t(
              "Typical ranges for guidance. The product label and local regulations come first. The summer line marks an afternoon of about 45 °C.",
            )}
          </p>
        </div>
      </section>
      <section className="wrap" id="our-clients">
        <h2>{t("Satisfied clients")}</h2>
        <Clients />
      </section>
      <section className="process" id="process">
        <div className="wrap">
          <h2>{t("From first inspection to final handover")}</h2>
          <ol>
            <li>
              <h3>{t("Inspect")}</h3>
              <p>
                {t(
                  "We assess the vehicle, the unit and the cargo needs, and find the cause of the fault.",
                )}
              </p>
            </li>
            <li>
              <h3>{t("Estimate")}</h3>
              <p>
                {t(
                  "You get a clear estimate with the repair, replacement and refurbishment options explained.",
                )}
              </p>
            </li>
            <li>
              <h3>{t("Work")}</h3>
              <p>
                {t(
                  "Work starts once you approve it. Technician checklists keep the workmanship consistent.",
                )}
              </p>
            </li>
            <li>
              <h3>{t("Hand over")}</h3>
              <p>
                {t(
                  "We test the operation, record what was done and recommend the next maintenance.",
                )}
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="contact" id="contact">
        <div className="wrap">
          <div className="reach">
            <h2>{t("Book your on-site visit")}</h2>
            <p>
              {t(
                "With our mobile reefer service in Jeddah, we bring the workshop to your fleet, by appointment. For routine cooling care and minor repairs, MS1 Express is our local service centre for trucks and vans.",
              )}
            </p>
            <dl>
              <dt>{t("Phone")}</dt>
              <dd>
                <a href="tel:+966570309983">+966 57 030 9983</a>
              </dd>
              <dt>{t("Chat")}</dt>
              <dd>
                <a href={whatsapp} target="_blank" rel="noopener">
                  {t("WhatsApp")}
                </a>
              </dd>
              <dt>{t("Email")}</dt>
              <dd>
                <a href="mailto:info@ms1coldchain.com">info@ms1coldchain.com</a>
              </dd>
              <dt>{t("Cities")}</dt>
              <dd>{t("Jeddah (HQ), Riyadh, Dammam")}</dd>
            </dl>
            <p className="small">
              {t(
                "Our national expansion plan also includes Makkah, Madinah, Qassim, Abha and Tabuk.",
              )}
            </p>
          </div>
          <VisitForm />
        </div>
      </section>
    </>
  );
}
