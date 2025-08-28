"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Building, Snowflake, Truck, CheckCircle, ArrowRight } from "lucide-react";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

export default function ServicesPage() {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{
        type: "tween",
        ease: [0.36, 0, 0.66, -0.56],
        duration: 0.4,
      }}
      className="py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-blue-100 text-blue-700">Our Services</Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Cold Chain Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored services designed to keep your cold chain operations running
            smoothly across Saudi Arabia
          </p>
        </motion.div>

        <div className="space-y-16">
          {[
            {
              title: "Reefer Unit Servicing (MS1 Thermo Care™)",
              description:
                "Professional maintenance, repair, and preventive care for refrigerated transport units with industry-leading expertise",
              features: [
                "24/7 Emergency Service",
                "Preventive Maintenance Programs",
                "Certified Technicians",
                "Genuine Parts Supply",
              ],
              icon: <Wrench className="h-12 w-12" />,
              color: "from-red-500 to-red-600",
              bgColor: "from-red-50 to-red-100",
            },
            {
              title: "Truck Body Manufacturing (MS1 Box Craft™)",
              description:
                "Custom-built refrigerated truck bodies engineered for optimal performance and durability in Saudi Arabia's climate",
              features: [
                "Custom Design & Build",
                "High-Quality Insulation",
                "Lightweight Materials",
                "Durability Testing",
              ],
              icon: <Building className="h-12 w-12" />,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-50 to-blue-100",
            },
            {
              title: "Chiller Installations (New & Used)",
              description:
                "Professional installation of refrigeration systems for various applications with complete system integration",
              features: [
                "New Equipment Installation",
                "Used Equipment Refurbishment",
                "System Integration",
                "Performance Testing",
              ],
              icon: <Snowflake className="h-12 w-12" />,
              color: "from-cyan-500 to-cyan-600",
              bgColor: "from-cyan-50 to-cyan-100",
            },
            {
              title: "Cold Store Construction",
              description:
                "Complete design and construction of cold storage facilities with advanced temperature control systems",
              features: [
                "Facility Design",
                "Construction Management",
                "Temperature Control Systems",
                "Quality Assurance",
              ],
              icon: <Building className="h-12 w-12" />,
              color: "from-teal-500 to-teal-600",
              bgColor: "from-teal-50 to-teal-100",
            },
            {
              title: "Fleet Mechanical Works",
              description:
                "Comprehensive mechanical and bodywork services for your entire logistics fleet with expert technicians",
              features: [
                "Engine Maintenance",
                "Body Repairs",
                "Fleet Management",
                "Scheduled Servicing",
              ],
              icon: <Truck className="h-12 w-12" />,
              color: "from-green-500 to-green-600",
              bgColor: " from-green-50 to-green-100",
            },
          ].map((service, index) => (
            <motion.div
              // key={index}
              // initial={{ opacity: 0, y: 50 }}
              // whileInView={{ opacity: 1, y: 0 }}
              // transition={{ delay: index * 0.1, duration: 0.6 }}
              // whileHover={{ scale: 1.02 }}
              // className="group"
              key={index}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}  // 👈 important
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white border-1 border-blue-100">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 p-8">
                    <CardHeader className="p-0 mb-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <motion.div
                          className={`text-white bg-gradient-to-br ${service.color} p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          {service.icon}
                        </motion.div>
                        <div>
                          <CardTitle className="text-3xl group-hover:text-blue-600 transition-colors duration-300">
                            {service.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0">
                      <CardDescription className="text-lg mb-6 leading-relaxed text-gray-700">
                        {service.description}
                      </CardDescription>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-center space-x-3"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: index * 0.1 + idx * 0.1,
                            }}
                            whileHover={{ x: 5 }}
                          >
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-600 font-medium">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  <motion.div
                    className={`bg-gradient-to-br ${service.bgColor} flex items-center justify-center p-12 relative overflow-hidden`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center relative z-10">
                      <motion.div
                        className={`text-gray-600 mb-6 group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.8 }}
                      >
                        {service.icon}
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Link href="/contact">
                          <Button
                            className={`bg-gradient-to-r ${service.color} hover:shadow-lg transition-all duration-300 text-white`}
                          >
                            Request Quote
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </motion.div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-4 right-4 w-6 h-6 bg-white/20 rounded-full" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 bg-white/20 rounded-full" />
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}