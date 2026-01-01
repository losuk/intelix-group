"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Shield, Lock, Eye, FileText } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "Data Collection",
    content: "We collect information that you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact our support team. This may include your name, email address, and company details.",
    icon: FileText
  },
  {
    title: "How We Use Data",
    content: "The information we collect is used to provide, maintain, and improve our services, develop new features, and protect Intelix Group and our users. We do not sell your personal data to third parties.",
    icon: Eye
  },
  {
    title: "Data Security",
    content: "We implement a variety of security measures to maintain the safety of your personal information. Your data is stored in secured networks and is only accessible by a limited number of persons.",
    icon: Lock
  },
  {
    title: "Compliance",
    content: "Our privacy practices are designed to comply with global data protection regulations, including GDPR and local data protection laws in the regions where we operate.",
    icon: Shield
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              At Intelix Group, we take your privacy seriously. This policy outlines how we handle your data.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 md:p-12 rounded-[40px]"
              >
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <section.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {section.content}
                    </p>
                  </div>
                </div>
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
