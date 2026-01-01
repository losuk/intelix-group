"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, MapPin, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const jobs = [
  {
    title: "Senior AI Engineer",
    department: "Engineering",
    location: "Remote / Kampala",
    type: "Full-time",
    link: "#"
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Kampala, Uganda",
    type: "Full-time",
    link: "#"
  },
  {
    title: "Cloud Architect",
    department: "Infrastructure",
    location: "Remote",
    type: "Contract",
    link: "#"
  },
  {
    title: "Data Scientist",
    department: "Data Science",
    location: "Kampala, Uganda",
    type: "Full-time",
    link: "#"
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Join the Mission</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're looking for passionate individuals to help us build the future of intelligent systems.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto mb-20">
            <div className="glass rounded-[40px] p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-10">Open Positions</h2>
              <div className="space-y-4">
                {jobs.map((job, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative p-6 rounded-2xl border border-white/5 hover:bg-white/5 transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.type}
                          </span>
                        </div>
                      </div>
                      <button className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "Remote Friendly", desc: "Work from anywhere in the world with our flexible remote policy." },
              { title: "Modern Tech Stack", desc: "We use the latest tools and technologies to solve complex problems." },
              { title: "Growth & Learning", desc: "Dedicated budget for your professional development and learning." }
            ].map((benefit, i) => (
              <div key={i} className="glass p-8 rounded-3xl text-center">
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
              </div>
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
