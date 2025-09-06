"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { db } from "../../lib/firebase"; // 👈 Firestore
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { useTranslations } from "next-intl"; // 👈 Translation hook

const pageVariants = {
  initial: { opacity: 0, x: 100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -100 },
};

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  // form state
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "contact-form"), {
        ...form,
        createdAt: Timestamp.now(),
      });
      setSuccess(t("form.success"));
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setSuccess(t("form.error"));
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: "tween", ease: [0.36, 0, 0.66, -0.56], duration: 0.4 }}
      className="py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-blue-100 text-blue-700">{t("badge")}</Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">{t("title")}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
            <Card className="mb-8 hover:shadow-xl transition-all duration-500 border-1 border-blue-100">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-blue-600" />
                  </div>
                  <span>{t("info.title")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    icon: <Phone className="h-5 w-5 text-blue-600" />,
                    label: t("info.hotline.label"),
                    value: t("info.hotline.value"),
                    description: t("info.hotline.desc"),
                  },
                  {
                    icon: <Mail className="h-5 w-5 text-blue-600" />,
                    label: t("info.email.label"),
                    value: t("info.email.value"),
                    description: t("info.email.desc"),
                  },
                  {
                    icon: <MapPin className="h-5 w-5 text-blue-600" />,
                    label: t("info.branches.label"),
                    value: t("info.branches.value"),
                    description: t("info.branches.desc"),
                  },
                ].map((contact, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-xl hover:bg-blue-50 transition-colors duration-300 cursor-pointer group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                  >
                    <div className="mt-1 group-hover:scale-110 transition-transform duration-300">
                      {contact.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{contact.label}</p>
                      <p className="text-gray-700 font-medium">{contact.value}</p>
                      <p className="text-sm text-gray-500">{contact.description}</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <Card className="hover:shadow-2xl transition-all duration-500 border-1 border-blue-100">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-green-600" />
                  </div>
                  <span>{t("form.title")}</span>
                </CardTitle>
                <CardDescription className="text-md">{t("form.subtitle")}</CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{t("form.name")}</Label>
                      <Input
                        id="name"
                        className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={t("form.placeholders.name")}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t("form.email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={t("form.placeholders.email")}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">{t("form.phone")}</Label>
                      <Input
                        id="phone"
                        className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder={t("form.placeholders.phone")}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="service">{t("form.service")}</Label>
                      <Input
                        id="service"
                        className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.service}
                        onChange={handleChange}
                        placeholder={t("form.placeholders.service")}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">{t("form.message")}</Label>
                    <Textarea
                      id="message"
                      className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t("form.placeholders.message")}
                      rows={4}
                      required
                    />
                  </div>

                  {success && <p className="text-sm text-center text-green-600">{success}</p>}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 text-lg shadow-lg"
                  >
                    {loading ? t("form.sending") : t("form.submit")}
                    <motion.div className="ml-2" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                      <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
