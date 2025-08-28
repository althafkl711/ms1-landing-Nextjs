"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Clock, MapPin, ArrowRight } from "lucide-react";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

export default function ProjectsPage() {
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
          <Badge className="mb-4 bg-blue-100 text-blue-700">Our Work</Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Recent Projects</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise and successful implementations across Saudi Arabia&apos;s cold chain industry
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Preventive Maintenance Program",
              location: "Jeddah",
              description:
                "Comprehensive maintenance program for 60+ reefer units, reducing downtime by 45% and extending equipment lifespan",
              details: "60+ Units • Preventive Maintenance • 24/7 Support",
              status: "Completed",
              statusColor: "bg-green-500",
              impact: "45% Downtime Reduction",
            },
            {
              title: "Refrigerated Bodies Manufacturing",
              location: "Riyadh",
              description:
                "12 custom refrigerated bodies built for major dairy distributor with specialized insulation and temperature control",
              details: "12 Custom Bodies • Box Craft™ • Dairy Specification",
              status: "Completed",
              statusColor: "bg-green-500",
              impact: "12 Custom Units Delivered",
            },
            {
              title: "Cold Store Warehouse",
              location: "Dammam",
              description:
                "600 m² cold storage facility with advanced temperature control systems, energy-efficient design, and modern monitoring",
              details: "600 m² • Temperature Control • Modern Design",
              status: "Completed",
              statusColor: "bg-green-500",
              impact: "600 m² Storage Capacity",
            },
            {
              title: "Second-hand Reefer Installation",
              location: "Multiple Cities",
              description:
                "Refurbishment and installation of used reefer units for logistics fleet, providing cost-effective cooling solutions",
              details: "Fleet Installation • Refurbishment • Multi-City",
              status: "Ongoing",
              statusColor: "bg-blue-500",
              impact: "Multi-City Deployment",
            },
          ].map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 1, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -10 }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 h-full border-0 bg-white ">
                <motion.div
                  className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 h-64 flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    />
                  </div>

                  <div className="text-center text-white relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Building className="h-20 w-20 mx-auto mb-4 drop-shadow-lg" />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Badge
                        className={`${project.statusColor} text-white border-0 shadow-lg hover:scale-105 transition-transform`}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {project.status}
                      </Badge>
                    </motion.div>
                  </div>

                  {/* Floating elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-3 h-3 bg-white/30 rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute bottom-8 left-6 w-2 h-2 bg-white/30 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  />
                </motion.div>

                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <Badge variant="outline" className="hover:bg-blue-50 transition-colors">
                      <MapPin className="h-3 w-3 mr-1" />
                      {project.location}
                    </Badge>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                      {project.impact}
                    </Badge>
                  </motion.div>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base mb-4 leading-relaxed text-gray-700">
                    {project.description}
                  </CardDescription>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 font-medium">{project.details}</p>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}