"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Target, Eye, Heart, Award } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const values = [
  {
    title: "Innovation First",
    description: "We constantly push the boundaries of what's possible with technology.",
    icon: Target
  },
  {
    title: "Client Centric",
    description: "Your success is our primary metric. We build for your specific needs.",
    icon: Heart
  },
  {
    title: "Global Vision",
    description: "Solutions built for local impact with a global standard of excellence.",
    icon: Eye
  },
  {
    title: "Integrity",
    description: "Transparency and security are at the core of every project we take on.",
    icon: Award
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">About Us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Intelix Group is a multidisciplinary technology firm dedicated to solving complex problems through intelligent design and engineering.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Founded with a vision to simplify complexity, Intelix Group has grown into a global leader in next-generation intelligence. We combine deep technical expertise with strategic thinking to deliver solutions that drive real-world impact.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether it's optimizing supply chains for logistics giants or enhancing guest experiences for luxury hotels, we bring the same level of dedication and innovation to every partnership.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-square rounded-[40px] bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent)]" />
              <div className="text-8xl font-bold text-gradient">IG</div>
            </motion.div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-[32px] text-center group hover:border-accent/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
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
