"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Globe, Smartphone, Code2 } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Website Development",
    description: "High-performance, responsive websites built with the latest technologies. We focus on speed, SEO, and exceptional user experience to help your brand stand out online.",
    features: ["Custom UI/UX Design", "Next.js & React Implementation", "SEO Optimization", "Performance Tuning", "CMS Integration"],
    icon: Globe
  },
  {
    title: "App Development",
    description: "Native and cross-platform mobile applications that provide seamless experiences across all devices. We build robust, scalable apps for iOS and Android.",
    features: ["iOS & Android Apps", "Cross-Platform (React Native)", "Mobile-First Design", "API Integration", "App Store Deployment"],
    icon: Smartphone
  },
  {
    title: "Software Development",
    description: "Custom software solutions tailored to your unique business needs. From enterprise systems to specialized tools, we engineer software that drives efficiency.",
    features: ["Custom Enterprise Solutions", "Cloud-Native Architecture", "Database Design", "System Integration", "Legacy System Modernization"],
    icon: Code2
  }
];

export default function Page() {
  return (
    <div className="mesh-gradient min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We specialize in delivering high-impact digital solutions through expert engineering and innovative design.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-[40px] group hover:border-accent/30 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform duration-500">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-6">{service.title}</h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <Link href="/" className="btn-action text-white px-8 py-4 rounded-xl text-lg inline-flex items-center gap-2 group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
