
'use client'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Truck, ChevronDown, Wrench, Building, Snowflake, CheckCircle, Shield, Zap, Star } from 'lucide-react'
import Link from 'next/link'
import Image from "next/image";
import FAQSection from './FaqSection'
import { useTranslations } from 'next-intl'

const pageVariants = {
  initial: { opacity: 0, x: -100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: 100 },
}



export default function HomePage() {
  const t = useTranslations('HomePage')
  const missionPoints = [
    t('vision.missionCard.items.p1'),
    t('vision.missionCard.items.p2'),
    t('vision.missionCard.items.p3'),
    t('vision.missionCard.items.p4')
  ];

  const testimonials = [
    {
      quote: t("clients.testimonials.0.quote"),
      company: t("clients.testimonials.0.company"),
      industry: t("clients.testimonials.0.industry"),
      rating: 5
    },
    {
      quote: t("clients.testimonials.1.quote"),
      company: t("clients.testimonials.1.company"),
      industry: t("clients.testimonials.1.industry"),
      rating: 5
    }
  ];


  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: [0.36, 0, 0.66, -0.56], duration: 0.4 }}
    >
      {/* Hero Section */}

      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpolygon points='50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Badge className="mb-6 bg-blue-100 text-blue-700">{t('hero.badge')}</Badge>
              </motion.div>

              <motion.h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                {t('hero.title1')}{' '}
                <motion.span
                  className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent"
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  {t('hero.title2')}
                </motion.span>
              </motion.h1>

              <motion.p className="text-xl text-gray-600 mb-10 leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                {t('hero.description')}
              </motion.p>

              <motion.div className="flex flex-col sm:flex-row gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/contact">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg group">
                      {t('hero.requestService')}
                      <motion.div className="ml-2" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <ArrowRight className="h-4 w-4" />
                      </motion.div>
                    </Button>
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50">
                      {t('hero.exploreSolutions')}
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right side with Truck visual */}
            <motion.div className="relative" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
              <div className="relative">
                <motion.div className="h-[400px] w-[100%] rounded-3xl p-12 text-center relative" whileHover={{ scale: 1.02 }}>
                  <Image
                    src="/Hero-Image.jpg"
                    alt={t('hero.imageAlt')}
                    fill
                    className="absolute top-0 left-0 object-contain opacity-100 pointer-events-none"
                  />
                  <motion.p className="text-white text-lg font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                    {t('hero.visualText')}
                  </motion.p>
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full" />
                </motion.div>

                <motion.div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }} whileHover={{ scale: 1.05, rotate: 5 }}>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{t('hero.stats.trucksServiced')}</p>
                    <p className="text-sm text-gray-600">{t('hero.stats.trucksLabel')}</p>
                  </div>
                </motion.div>

                <motion.div className="absolute -bottom-6 -right-0 bg-white rounded-2xl p-4 shadow-xl" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }} whileHover={{ scale: 1.05, rotate: -5 }}>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{t('hero.stats.cities')}</p>
                    <p className="text-sm text-gray-600">{t('hero.stats.citiesLabel')}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="h-6 w-6 text-gray-400" />
        </motion.div>
      </section>


      {/* Services Overview - translation-ready */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-4 bg-blue-100 text-blue-700">{t('services.badge')}</Badge>
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('services.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('services.description')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/** keep icons/colors in code, text comes from translations */}
            {[
              { key: 'reefer', icon: <Wrench className="h-8 w-8" />, color: 'from-blue-500 to-blue-600' },
              { key: 'body', icon: <Building className="h-8 w-8" />, color: 'from-indigo-500 to-indigo-600' },
              { key: 'chiller', icon: <Snowflake className="h-8 w-8" />, color: 'from-cyan-500 to-cyan-600' },
              { key: 'coldStore', icon: <Building className="h-8 w-8" />, color: 'from-teal-500 to-teal-600' },
              { key: 'fleet', icon: <Truck className="h-8 w-8" />, color: 'from-green-500 to-green-600' }
            ].map((service, index) => {
              // pull translated features array (next-intl: t.raw available in many setups)
              const features: string[] = (typeof t.raw === 'function') ? (t.raw(`services.items.${service.key}.features`) || []) : [];
              return (
                <motion.div
                  key={service.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 bg-white relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    <CardHeader className="relative">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        {service.icon}
                      </motion.div>
                      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                        {t(`services.items.${service.key}.title`)}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="relative">
                      <CardDescription className="text-base mb-4 leading-relaxed">
                        {t(`services.items.${service.key}.description`)}
                      </CardDescription>

                      <div className="space-y-2">
                        {features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-center space-x-2"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: (index * 0.1) + (idx * 0.1) }}
                          >
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>


      {/* Sub-Brands */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              {t('subbrands.badge')}
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {t('subbrands.title')}
            </h2>
            <p className="text-xl text-gray-600">{t('subbrands.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: t('subbrands.brands.thermoCare.name'),
                description: t('subbrands.brands.thermoCare.description'),
                color: "from-red-500 to-red-600",
                bgColor: "bg-red-50",
                textColor: "text-red-700",
                icon: <Wrench className="h-8 w-8" />
              },
              {
                name: t('subbrands.brands.boxCraft.name'),
                description: t('subbrands.brands.boxCraft.description'),
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50",
                textColor: "text-blue-700",
                icon: <Building className="h-8 w-8" />
              },
              {
                name: t('subbrands.brands.coolCare.name'),
                description: t('subbrands.brands.coolCare.description'),
                color: "from-green-500 to-green-600",
                bgColor: "bg-green-50",
                textColor: "text-green-700",
                icon: <Snowflake className="h-8 w-8" />
              }
            ].map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card
                  className={`text-center h-full hover:shadow-2xl transition-all duration-500 ${brand.bgColor} border-0 relative overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <CardHeader className="relative">
                    <motion.div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${brand.color} flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      {brand.icon}
                    </motion.div>
                    <CardTitle
                      className={`text-2xl ${brand.textColor} group-hover:scale-105 transition-transform duration-300`}
                    >
                      {brand.name}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="relative">
                    <CardDescription className="text-base leading-relaxed">
                      {brand.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Vision & Mission */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              {t('vision.badge')}
            </Badge>
            <h2 className="text-4xl font-bold mb-6">
              {t('vision.title')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white h-full hover:bg-white/15 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-white text-2xl">
                      {t('vision.visionCard.title')}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    {t('vision.visionCard.description')}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white h-full hover:bg-white/15 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-white text-2xl">
                      {t('vision.missionCard.title')}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>

                  <ul className="text-blue-100 space-y-3 text-lg">
                    {missionPoints.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              {t("clients.badge")}
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {t("clients.title")}
            </h2>
            <p className="text-xl text-gray-600">{t("clients.subtitle")}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-blue-50 border-0 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

                  <CardHeader className="relative">
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                        >
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                      {testimonial.company}
                    </CardTitle>
                    <p className="text-sm text-gray-500">{testimonial.industry}</p>
                  </CardHeader>

                  <CardContent className="relative">
                    <blockquote className="text-base leading-relaxed text-gray-700 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>




      <section  >
        <FAQSection />
      </section>

      {/* You can then paste Services Overview, Sub-Brands, Vision/Mission, Testimonials sections from your original code here in the same structure. */}
    </motion.div>
  )
}
