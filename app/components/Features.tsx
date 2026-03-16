"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  ScanLine,
  RefreshCw,
  Lock,
  Bot,
} from "lucide-react";

const features = [
  {
    icon: ShieldAlert,
    title: "Drug Interaction Checker",
    description:
      "Detect dangerous drug combinations and alert healthcare providers in real-time before dispensing.",
    color: "from-teal-500 to-teal-600",
    bgLight: "bg-teal-50",
  },
  {
    icon: ScanLine,
    title: "OCR Prescription Scanner",
    description:
      "Upload and scan handwritten or printed prescriptions using advanced OCR technology.",
    color: "from-cyan-500 to-cyan-600",
    bgLight: "bg-cyan-50",
  },
  {
    icon: RefreshCw,
    title: "Alternative Drug Finder",
    description:
      "Suggest safer alternative medications based on patient history, allergies, and drug profiles.",
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
  },
  {
    icon: Lock,
    title: "Controlled Drug Verification",
    description:
      "Verify and track controlled substance prescriptions with regulatory compliance checks.",
    color: "from-teal-600 to-teal-700",
    bgLight: "bg-teal-50",
  },
  {
    icon: Bot,
    title: "AI Clinical Assistant",
    description:
      "An evidence-based clinical guidance system powered by medical knowledge graphs and AI.",
    color: "from-indigo-500 to-indigo-600",
    bgLight: "bg-indigo-50",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-transparent relative">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-100/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Features
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Futuristic, professional tools with soft shadows — built for modern
            healthcare technology platforms.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card rounded-2xl p-7 cursor-default group hover:shadow-xl transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bgLight} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
