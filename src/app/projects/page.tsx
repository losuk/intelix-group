"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Code2, Rocket, Globe2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "Vendow Marketplace",
    category: "Upcoming Project",
    status: "In Development",
    description: "A next-generation digital marketplace designed to revolutionize commerce in the region. Built with scalability and user experience at its core.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["E-commerce", "Next.js", "Cloud Infrastructure"],
    icon: Rocket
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Upcoming Projects</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're constantly building the future. Here's a look at what's currently in our development pipeline.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-[40px] overflow-hidden group hover:border-accent/30 transition-all duration-500"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-widest">
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-10 flex flex-col justify-center">
                    <span className="text-accent text-sm font-semibold uppercase tracking-wider mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-4xl font-bold mb-6">{project.title}</h3>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="px-4 py-2 rounded-xl bg-white/5 text-sm font-medium border border-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>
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
