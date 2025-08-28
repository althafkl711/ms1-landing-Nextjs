

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Building, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { db } from "../../lib/firebase"; // 👈 Firestore
import { collection, addDoc, Timestamp } from "firebase/firestore";

const pageVariants = {
  initial: { opacity: 0, x: 100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -100 },
};

export default function ContactPage() {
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
      setSuccess("✅ Message sent successfully!");
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setSuccess("❌ Failed to send message. Try again.");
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
          <Badge className="mb-4 bg-blue-100 text-blue-700">Contact Us</Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to optimize your cold chain operations? Our team is here to help you find the perfect solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info + Facility Visual */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
            {/* Contact Info Card */}
            <Card className="mb-8 hover:shadow-xl transition-all duration-500 border-1 border-blue-100">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-blue-600" />
                  </div>
                  <span>Contact Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    icon: <Phone className="h-5 w-5 text-blue-600" />,
                    label: "Hotline",
                    value: "+966 57 030 9983",
                    description: "24/7 Emergency Support",
                  },
                  {
                    icon: <Mail className="h-5 w-5 text-blue-600" />,
                    label: "Email",
                    value: "muhammadsaleef@markazsulaiman.com",
                    description: "Get a response within 24 hours",
                  },
                  {
                    icon: <MapPin className="h-5 w-5 text-blue-600" />,
                    label: "Branches",
                    value: "Jeddah (HQ), Riyadh, Dammam, Makkah",
                    description: "+ more locations coming soon",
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

            {/* Facility Visual Card */}
            {/* <motion.div
              className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-8 text-center relative overflow-hidden shadow-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 opacity-20">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
              </div>
              <motion.div
                animate={{ scale: [1, 1.05, 1], rotateY: [0, 5, 0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative z-10"
              >
                <Building className="h-24 w-24 text-white mx-auto mb-4 drop-shadow-lg" />
              </motion.div>
              <h3 className="text-white text-xl font-bold mb-2 relative z-10">Cold Chain Facility & Logistics Hub</h3>
              <p className="text-blue-100 relative z-10">State-of-the-art facilities across Saudi Arabia</p>
              <div className="absolute top-4 right-4 w-6 h-6 bg-white/20 rounded-full" />
              <div className="absolute bottom-4 left-4 w-4 h-4 bg-white/20 rounded-full" />
            </motion.div> */}
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <Card className="hover:shadow-2xl transition-all duration-500 border-1 border-blue-100">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-green-600" />
                  </div>
                  <span>Send us a Message</span>
                </CardTitle>
                <CardDescription className="text-md">
                  Fill out the form below and we&apos;ll get back to you within 24 hours
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input id="name" className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                       value={form.name} onChange={handleChange} 
                       placeholder="Your full name" required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        type="email" value={form.email} onChange={handleChange} placeholder="your.email@company.com" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input id="phone" className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.phone} onChange={handleChange} placeholder="+966-5-XXXX-XXXX" required />
                    </div>
                    <div>
                      <Label htmlFor="service">Service Required</Label>
                      <Input id="service" className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.service} onChange={handleChange} placeholder="e.g. Reefer Maintenance" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea id="message" className="mt-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        value={form.message} onChange={handleChange} placeholder="Tell us about your cold chain needs..." rows={4} required />
                  </div>

                  {success && <p className="text-sm text-center text-green-600">{success}</p>}

                  <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 text-lg shadow-lg">
                    {loading ? "Sending..." : "Send Message"}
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
