

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ---------------- FAQ Data & Type ----------------
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isOpen?: boolean;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: "1",
    question:
      "What cold chain services does MS1 Cold Chain Technologies provide in Saudi Arabia?",
    answer:
      "MS1 Cold Chain Technologies offers comprehensive cold chain solutions across Saudi Arabia including reefer unit servicing and repairs, refrigerated truck body manufacturing, chiller installation and maintenance, cold storage construction, and fleet mechanical works. Our three specialized sub-brands - MS1 Thermo Care™ for maintenance, MS1 Box Craft™ for manufacturing, and MS1 Cool Care™ for installations - ensure expert service delivery.",
    isOpen: true,
  },
  {
    id: "2",
    question: "How quickly can you respond to emergency reefer unit breakdowns?",
    answer:
      "We provide 24/7 emergency response services across Saudi Arabia with our mobile repair units. Our average response time is 2-4 hours in major cities like Riyadh, Jeddah, and Dammam, and within 6-8 hours in other locations. Our certified technicians carry essential spare parts and diagnostic equipment to resolve most issues on-site, minimizing your cargo exposure time.",
    isOpen: false,
  },
  {
    id: "3",
    question: "Which cities and regions in Saudi Arabia do you serve?",
    answer:
      "MS1 Cold Chain Technologies serves all major cities and regions across Saudi Arabia including Riyadh, Jeddah, Dammam, Mecca, Medina, Khobar, Dhahran, Jubail, and Yanbu. We have strategically located service centers and mobile units to ensure comprehensive coverage throughout the Kingdom, supporting Vision 2030 logistics initiatives.",
    isOpen: false,
  },
  {
    id: "4",
    question: "Do you offer preventive maintenance contracts for reefer fleets?",
    answer:
      "Yes, we offer comprehensive preventive maintenance contracts tailored to your fleet size and operational requirements. Our maintenance programs include regular inspections, performance optimization, component replacement schedules, detailed reporting, and priority emergency support. These contracts help reduce unexpected breakdowns by up to 70% and extend equipment lifespan.",
    isOpen: false,
  },
  {
    id: "5",
    question: "What certifications and standards do your technicians follow?",
    answer:
      "All our technicians are certified by leading OEMs including Carrier Transicold, Thermo King, and Zanotti. They follow international standards including ISO 9001:2015 for quality management, HACCP for food safety, and SASO regulations for Saudi Arabian compliance. Our team receives continuous training on latest refrigeration technologies and safety protocols.",
    isOpen: false,
  },
  {
    id: "6",
    question: "How do you ensure temperature integrity during cold chain transport?",
    answer:
      "We ensure temperature integrity through multi-layered monitoring including GPS-enabled temperature logging systems, real-time alerts for temperature deviations, pre-trip inspections, route optimization for minimal exposure time, and backup power systems. Our equipment maintains temperatures from -30°C to +30°C with ±0.5°C accuracy, meeting pharmaceutical and food grade requirements.",
    isOpen: false,
  },
  {
    id: "7",
    question: "What is the difference between your three sub-brands?",
    answer:
      "MS1 Thermo Care™ specializes in maintenance and repair services for all refrigeration equipment. MS1 Box Craft™ focuses on manufacturing custom refrigerated truck bodies and insulated containers. MS1 Cool Care™ handles installation and commissioning of chillers, cold storage facilities, and temperature-controlled environments. Each brand brings specialized expertise while maintaining our unified quality standards.",
    isOpen: false,
  },
  {
    id: "8",
    question: "Do you provide cold storage construction and design services?",
    answer:
      "Yes, through MS1 Cool Care™, we provide complete cold storage solutions from design to commissioning. Our services include site assessment, thermal modeling, energy-efficient design, construction management, refrigeration system installation, and commissioning. We build facilities ranging from 100 to 50,000+ square meters for food distribution, pharmaceuticals, and logistics centers.",
    isOpen: false,
  },
  // ... keep your other FAQ items
];

// ---------------- Page Variants ----------------
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

// ---------------- FAQ Item ----------------
interface FAQItemComponentProps {
  faq: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItemComponent: React.FC<FAQItemComponentProps> = ({
  faq,
  index,
  isOpen,
  onToggle,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
  >
    <Card
      onClick={onToggle}
      className="cursor-pointer border-0 shadow-sm hover:shadow-md transition-all duration-500 bg-white p-2"
    >
      <CardHeader className="flex flex-row items-center justify-between px-2 py-2">
        <CardTitle className="text-sm sm:text-base md:text-md  font-regular text-gray-800">
          {faq.question}
        </CardTitle>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? (
            <Minus className="w-6 h-6 text-blue-600" strokeWidth={2} />
          ) : (
            <Plus className="w-6 h-6 text-blue-600" strokeWidth={2} />
          )}
        </motion.div>
      </CardHeader>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <CardContent>
              <p className="text-sm sm:text-base md:text-md text-gray-600 leading-relaxed">{faq.answer}</p>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  </motion.div>
);

// ---------------- Main FAQ Section ----------------
export default function FAQSection() {
  const [faqs, setFaqs] = useState<FAQItem[]>(FAQ_DATA);

  const toggleFAQ = (id: string) => {
    setFaqs((prevFaqs) =>
      prevFaqs.map((faq) =>
        faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
      )
    );
  };

  return (
    <motion.section
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{
        type: "tween",
        ease: [0.36, 0, 0.66, -0.56],
        duration: 0.4,
      }}
      className="py-24 bg-gray-50"
    >
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Badge className="mb-4 bg-blue-100 text-blue-700">Support</Badge>
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Everything you need to know about our cold chain solutions and
          services across Saudi Arabia.
        </p>
      </motion.div>

      {/* FAQ Items */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6 p-4">
        {faqs.map((faq, index) => (
          <FAQItemComponent
            key={faq.id}
            faq={faq}
            index={index}
            isOpen={faq.isOpen ?? false}
            onToggle={() => toggleFAQ(faq.id)}
          />
        ))}
      </div>
    </motion.section>
  );
}

