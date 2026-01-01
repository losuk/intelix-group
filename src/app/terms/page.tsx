"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Scale, UserCheck, AlertCircle, Ban } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const terms = [
  {
    title: "Acceptance of Terms",
    content: "By accessing and using Intelix Group's services, you agree to be bound by these Terms of Service and all applicable laws and regulations.",
    icon: UserCheck
  },
  {
    title: "Use License",
    content: "Permission is granted to temporarily access the materials on Intelix Group's platform for personal, non-commercial transitory viewing only.",
    icon: Scale
  },
  {
    title: "Prohibited Conduct",
    content: "Users are prohibited from violating security features, using automated systems to access the site, or engaging in any activity that disrupts our services.",
    icon: Ban
  },
  {
    title: "Disclaimer",
    content: "The materials on Intelix Group's platform are provided on an 'as is' basis. We make no warranties, expressed or implied, regarding the accuracy or reliability of these materials.",
    icon: AlertCircle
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Terms of Service</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Please read these terms carefully before using our platform and services.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {terms.map((term, i) => (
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
                    <term.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-4">{term.title}</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {term.content}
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
