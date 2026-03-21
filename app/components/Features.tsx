"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  ScanLine,
  RefreshCw,
  Lock,
  Activity,
  Network,
} from "lucide-react";

const features = [
  {
    icon: Network,
    title: "Knowledge Graph Integration",
    description:
      "Visualize drug relationships, contraindications, and interaction pathways using our multi-node graph engine.",
    color: "from-teal-500 to-teal-600",
    bgLight: "bg-teal-50",
  },
  {
    icon: ShieldAlert,
    title: "Real-time Interaction Checker",
    description:
      "Automatically screen prescriptions against millions of known drug-drug, drug-disease, and drug-food interactions.",
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
  },
  {
    icon: ScanLine,
    title: "OCR Prescription Scanner",
    description:
      "Digitize handwritten or poorly printed prescriptions with 99.8% medical term recognition accuracy.",
    color: "from-cyan-500 to-cyan-600",
    bgLight: "bg-cyan-50",
  },
  {
    icon: Activity,
    title: "Reverse Symptom Detector",
    description:
      "Input a patient's unexpected symptom to instantly identify which of their current medications is the likely culprit.",
    color: "from-indigo-500 to-indigo-600",
    bgLight: "bg-indigo-50",
  },
  {
    icon: RefreshCw,
    title: "Smart Alternatives Engine",
    description:
      "When a danger is detected, AI immediately suggests the safest alternative within the same therapeutic class.",
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
  },
  {
    icon: Lock,
    title: "Clinical Risk Stratification",
    description:
      "Alerts are intelligently color-coded to prevent alert fatigue, helping you focus only on critical interventions.",
    color: "from-teal-600 to-teal-700",
    bgLight: "bg-teal-50",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-block text-teal-600 text-xs font-bold tracking-widest uppercase mb-3"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Comprehensive Clinical Intelligence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            DataDose equips healthcare professionals with the exact tools needed to eliminate medication errors without slowing down clinical workflows.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bgLight} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  {feature.description}
                </p>
                <a href="#interactive-demo" className="text-teal-600 text-xs font-bold uppercase tracking-wider group-hover:underline inline-flex items-center gap-1">
                  See it in action <span className="text-lg leading-none">&rsaquo;</span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
