"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  Layers, 
  Globe, 
  Cpu, 
  BarChart3,
  ChevronRight,
  Search,
  Plus,
  Minus,
  Code2,
  Rocket,
  Smartphone
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const transition = { duration: 0.6, ease: "easeOut" as const };

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const partners = [
  "Prism Contruction co. ltd", 
  "The Emin Pasha Hotel and Spa", 
  "Vendow", 
  "Dark Clays", 
  "Dark Clays Imports and Exports", 
  "Aurexis Technologies"
];

const steps = [
  {
    title: "Discovery",
    description: "We work closely with you to understand your unique business requirements and goals.",
    icon: Search
  },
  {
    title: "Development",
    description: "Our expert engineers build your custom solution using the latest web and mobile technologies.",
    icon: Code2
  },
  {
    title: "Deployment",
    description: "We launch your project with rigorous testing and provide ongoing support for scale.",
    icon: Rocket
  }
];

const faqs = [
  {
    question: "What services do you offer?",
    answer: "Intelix Group specializes in high-performance Website Development, Native/Cross-platform App Development, and custom Enterprise Software Development."
  },
  {
    question: "Do you have any current projects?",
    answer: "Yes! We are currently developing the Vendow Marketplace, a next-generation digital commerce platform."
  },
  {
    question: "How long does a typical project take?",
    answer: "Timelines vary based on complexity, but most web projects take 4-8 weeks, while mobile apps and complex software solutions may take 3-6 months."
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-border py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none"
      >
        <span className="text-xl font-bold">{question}</span>
        {isOpen ? <Minus className="w-5 h-5 text-accent" /> : <Plus className="w-5 h-5 text-accent" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <div className="mesh-gradient min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm font-medium border-accent/20"
              >
                <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="text-accent">Available for Enterprise</span>
              </motion.div>
              
              <motion.h1 
                {...fadeInUp}
                transition={transition}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
              >
                Intelligence <br />
                <span className="text-gradient">Simplified.</span>
              </motion.h1>
              
              <motion.p 
                {...fadeInUp}
                transition={{ ...transition, delay: 0.2 }}
                className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                Harness the next wave of automation and analytics. 
                Built for forward-thinking teams who value speed and clarity.
              </motion.p>
              
              <motion.div 
                {...fadeInUp}
                transition={{ ...transition, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <button className="btn-action text-white px-8 py-4 rounded-xl text-lg group">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="glass px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors">
                  View Demo
                </button>
              </motion.div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 blur-[120px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-end/20 blur-[120px] rounded-full animate-float" />
          </div>
        </section>

        {/* Partners Section */}
        <section className="pb-20 border-b border-border/50 overflow-hidden">
          <div className="container mx-auto px-6 mb-12">
            <p className="text-center text-muted-foreground font-medium uppercase tracking-widest text-sm">
              Trusted by industry leaders
            </p>
          </div>
          
          <div className="relative flex overflow-x-hidden">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 30, 
                ease: "linear", 
                repeat: Infinity 
              }}
              className="flex items-center gap-16 whitespace-nowrap px-8"
            >
              {[...partners, ...partners].map((partner, i) => (
                <div key={i} className="text-2xl font-bold tracking-tighter opacity-50 hover:opacity-100 transition-opacity cursor-default">
                  {partner}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="section-padding">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Core Capabilities</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive tools designed to scale your operations with modern technology.
              </p>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { icon: Globe, title: "Web Development", desc: "High-performance, responsive websites built with the latest technologies for maximum speed and SEO." },
                { icon: Smartphone, title: "App Development", desc: "Native and cross-platform mobile applications providing seamless experiences on all devices." },
                { icon: Code2, title: "Software Development", desc: "Custom software solutions and enterprise systems tailored to your unique business needs." },
                { icon: Zap, title: "Optimized Speed", desc: "Built for performance, delivering results with minimal latency." },
                { icon: Shield, title: "Secure Infrastructure", desc: "Advanced security protocols and compliance standards for your digital assets." },
                { icon: Layers, title: "Flexible Integration", desc: "Our solutions work seamlessly with your existing software and business stack." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="glass p-8 rounded-3xl hover:border-accent/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* How it Works Section */}
        <section className="section-padding bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">The Process</h2>
              <p className="text-muted-foreground text-lg">
                Three simple steps to unlock the full potential of your data.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="mb-8 w-16 h-16 rounded-2xl glass flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8" />
                    <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-accent/50 to-transparent -ml-4 z-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="glass grid grid-cols-2 lg:grid-cols-4 gap-8 p-12 rounded-[40px] text-center">
              {[
                { label: "Active Users", value: "500K+" },
                { label: "Data Points", value: "12B+" },
                { label: "Uptime", value: "99.99%" },
                { label: "Countries", value: "140+" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Common Questions</h2>
              <p className="text-muted-foreground text-lg">
                Find answers to frequently asked questions about our platform.
              </p>
            </div>
            
            <div className="glass rounded-[40px] p-8 md:p-12">
              {faqs.map((faq, i) => (
                <FAQItem key={i} {...faq} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding">
          <div className="container mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[40px] bg-primary p-12 md:p-24 text-center text-primary-foreground"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.5),transparent)]" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to evolve?</h2>
                <p className="text-primary-foreground/70 text-xl mb-12 max-w-2xl mx-auto">
                  Join the thousands of forward-thinking companies already using Intelix Group to drive growth.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <button className="bg-white text-primary px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition-transform">
                    Create Free Account
                  </button>
                  <Link href="/contact" className="flex items-center gap-2 font-semibold hover:gap-3 transition-all">
                    Talk to Sales <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
