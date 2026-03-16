"use client";

import { motion } from "framer-motion";
import {
  Pill,
  Stethoscope,
  Building2,
  ShieldCheck,
  Target,
} from "lucide-react";

interface WorkflowStep {
  label: string;
}

interface RoleWorkflow {
  icon: React.ElementType;
  role: string;
  color: string;
  bgLight: string;
  borderColor: string;
  goal: string;
  steps: WorkflowStep[];
}

const workflows: RoleWorkflow[] = [
  {
    icon: Pill,
    role: "Pharmacist",
    color: "text-teal-600",
    bgLight: "bg-teal-50",
    borderColor: "border-teal-200",
    goal: "Help pharmacists detect medication risks before dispensing.",
    steps: [
      { label: "Login" },
      { label: "Dashboard" },
      { label: "Enter Prescription" },
      { label: "OCR Processing" },
      { label: "Drug Interaction Engine" },
      { label: "Risk Detection" },
      { label: "Alert System" },
      { label: "Alternative Suggestions" },
      { label: "Dispense Medication" },
      { label: "Save Record" },
    ],
  },
  {
    icon: Stethoscope,
    role: "Physician",
    color: "text-blue-600",
    bgLight: "bg-blue-50",
    borderColor: "border-blue-200",
    goal: "Assist doctors in creating safer prescriptions.",
    steps: [
      { label: "Login" },
      { label: "Dashboard" },
      { label: "Open Patient Record" },
      { label: "Create Prescription" },
      { label: "Cumulative Analysis" },
      { label: "Risk Detection" },
      { label: "Treatment Plan" },
      { label: "Symptom Detector" },
      { label: "AI Assistant" },
      { label: "Approve & Save" },
    ],
  },
  {
    icon: Building2,
    role: "Enterprise Admin",
    color: "text-purple-600",
    bgLight: "bg-purple-50",
    borderColor: "border-purple-200",
    goal: "Help hospitals monitor medication safety and clinical activity.",
    steps: [
      { label: "Login" },
      { label: "Enterprise Dashboard" },
      { label: "User Management" },
      { label: "Clinical Analytics" },
      { label: "Safety Monitoring" },
      { label: "API Integration" },
      { label: "Reports Export" },
    ],
  },
  {
    icon: ShieldCheck,
    role: "Super Admin",
    color: "text-rose-600",
    bgLight: "bg-rose-50",
    borderColor: "border-rose-200",
    goal: "Maintain the medical AI platform and update drug knowledge.",
    steps: [
      { label: "Login" },
      { label: "System Dashboard" },
      { label: "Subscriptions" },
      { label: "Medical Knowledge DB" },
      { label: "Data Pipelines" },
      { label: "System Monitoring" },
      { label: "Knowledge Graph" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Workflows() {
  return (
    <section id="workflows" className="py-24 bg-transparent relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-teal-100/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">
            Platform Roles
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            System Workflows
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Four distinct user roles with specialized workflows designed for
            healthcare safety and efficiency.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {workflows.map((wf, i) => {
            const Icon = wf.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="glass-card-strong rounded-2xl p-6 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl ${wf.bgLight} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-5 h-5 ${wf.color}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {wf.role}
                    </h3>
                    <p className="text-xs text-slate-400">Workflow</p>
                  </div>
                </div>

                {/* Workflow steps */}
                <div className="mb-4 pl-2">
                  {wf.steps.map((step, si) => (
                    <div key={si} className="flex items-start gap-2.5">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-6 h-6 rounded-full ${wf.bgLight} ${wf.borderColor} border flex items-center justify-center text-[10px] font-bold ${wf.color} flex-shrink-0`}
                        >
                          {si + 1}
                        </div>
                        {si < wf.steps.length - 1 && (
                          <div className={`w-px h-5 ${wf.bgLight.replace('bg-', 'bg-')}`} style={{ backgroundColor: `var(--color-${wf.bgLight.replace('bg-','').replace('-50','')}-200, #e2e8f0)` }}>
                            <div className="w-px h-full bg-slate-200" />
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-slate-600 font-medium pt-1">
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Goal */}
                <div className={`flex items-start gap-2 p-3 rounded-xl ${wf.bgLight} border ${wf.borderColor}`}>
                  <Target className={`w-3.5 h-3.5 ${wf.color} mt-0.5 flex-shrink-0`} />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold">Goal:</span> {wf.goal}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
