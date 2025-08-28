'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Truck, Shield, Zap, Star, Wrench, Building, Snowflake, CheckCircle } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 }
};

export default function AboutPage() {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{
        type: 'tween',
        ease: [0.36, 0, 0.66, -0.56],
        duration: 0.4
      }}
      className="py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Who We Are */}
        <section className="mb-24">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">About Us</Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Who We Are</h1>
            <p className="text-xl text-gray-600">Family-driven business expanding excellence across Saudi Arabia</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                MS1 Cold Chain Technologies began as a family-driven business with a vision to revolutionize
                cold chain logistics in Saudi Arabia. Starting with 2 branches in Jeddah and Riyadh,
                we have expanded to 7 locations across the Kingdom, serving thousands of clients.
              </p>

              <motion.div
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute top-4 right-4 w-6 h-6 bg-blue-200 rounded-full opacity-50" />
                <div className="absolute bottom-4 left-4 w-4 h-4 bg-blue-300 rounded-full opacity-30" />

                <motion.h3
                  className="text-4xl font-bold text-blue-600 mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  3,000+
                </motion.h3>
                <p className="text-lg text-gray-700 font-medium">Trucks serviced annually across our network</p>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-12 text-center relative overflow-hidden shadow-2xl">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-white/20 rounded-full"
                    initial={{ x: Math.random() * 300, y: Math.random() * 300, scale: 0 }}
                    animate={{ y: [0, -30, 0], scale: [0, 1, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
                  />
                ))}

                <motion.div
                  animate={{ rotateY: [0, 15, 0, -15, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <Truck className="h-32 w-32 text-white mx-auto mb-6 drop-shadow-lg" />
                </motion.div>

                <p className="text-white text-lg font-medium">Expanding Excellence Across Saudi Arabia</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-24">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">Our Values</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Core Values That Drive Us</h2>
            <p className="text-xl text-gray-600">The principles that guide every decision and action we take</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Reliability', description: 'Dependable service you can count on, every time', icon: <Truck className="h-8 w-8" />, color: 'from-blue-500 to-blue-600', bgColor: 'from-blue-50 to-blue-100' },
              { title: 'Safety', description: 'Highest safety standards in everything we do', icon: <Shield className="h-8 w-8" />, color: 'from-green-500 to-green-600', bgColor: 'from-green-50 to-green-100' },
              { title: 'Innovation', description: 'Continuous improvement and modern solutions', icon: <Zap className="h-8 w-8" />, color: 'from-purple-500 to-purple-600', bgColor: 'from-purple-50 to-purple-100' },
              { title: 'Customer Focus', description: 'Your success is our priority', icon: <Star className="h-8 w-8" />, color: 'from-orange-500 to-orange-600', bgColor: 'from-orange-50 to-orange-100' }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className={`text-center h-full hover:shadow-2xl transition-all duration-500 bg-gradient-to-br ${value.bgColor} border-0 relative overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <CardHeader className="relative">
                    <motion.div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      {value.icon}
                    </motion.div>
                    <CardTitle className="group-hover:scale-105 transition-transform duration-300">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative">
                    <CardDescription className="text-base leading-relaxed">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Sub-brands */}
        <motion.section
          className="mb-24 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`
              }}
            />
          </div>

          <motion.div className="text-center mb-12 relative" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 bg-blue-100 text-blue-700">Our Brands</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Sub-Brands</h2>
            <p className="text-xl text-gray-600">Specialized expertise under trusted brand names</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              { name: 'MS1 Thermo Care™', description: 'Specialized service brand for reefer units and preventive maintenance programs across Saudi Arabia.', color: 'from-red-500 to-red-600', bgColor: 'bg-red-50', textColor: 'text-red-700', icon: <Wrench className="h-8 w-8" /> },
              { name: 'MS1 Box Craft™', description: 'Premium refrigerated truck body and chiller box manufacturing with cutting-edge technology.', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50', textColor: 'text-blue-700', icon: <Building className="h-8 w-8" /> },
              { name: 'MS1 Cool Care™', description: 'Multi-brand installations, cold store maintenance, and comprehensive cooling solutions.', color: 'from-green-500 to-green-600', bgColor: 'bg-green-50', textColor: 'text-green-700', icon: <Snowflake className="h-8 w-8" /> }
            ].map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className={`h-full hover:shadow-2xl transition-all duration-500 ${brand.bgColor} border-0 relative overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <CardHeader className="relative">
                    <motion.div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${brand.color} flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      {brand.icon}
                    </motion.div>
                    <CardTitle className={`text-center text-2xl ${brand.textColor} group-hover:scale-105 transition-transform duration-300`}>
                      {brand.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative">
                    <CardDescription className="text-center text-base leading-relaxed">{brand.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Vision & Mission */}
        <motion.section
          className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white rounded-3xl p-12 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }} whileHover={{ scale: 1.02 }}>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Our Vision 2035</h2>
              </div>
              <p className="text-blue-100 text-lg leading-relaxed">
                To be the leading integrated cold chain solutions provider in the Middle East,
                enabling smarter logistics through technology, innovation, and service excellence.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }} whileHover={{ scale: 1.02 }}>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <ul className="text-blue-100 space-y-4 text-lg">
                {[
                  'Deliver reliable cold chain solutions across Saudi Arabia',
                  'Maintain highest standards in service quality and safety',
                  'Innovate continuously to meet evolving market needs',
                  'Build lasting partnerships with our clients',
                  "Support Saudi Arabia's Vision 2030 logistics goals"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-3"
                    whileHover={{ x: 5 }}
                  >
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
