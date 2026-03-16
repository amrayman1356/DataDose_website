"use client";

import { motion } from "framer-motion";
import {
  ScanLine,
  AlertTriangle,
  User,
  Bell,
  Search,
  FileText,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle2,
  XCircle,
  Pill,
} from "lucide-react";

function MiniChart({ color = "#14b8a6" }: { color?: string }) {
  return (
    <svg viewBox="0 0 120 40" className="w-full h-10">
      <defs>
        <linearGradient id={`mc-${color.replace('#','')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`M 0 35 Q 15 28, 30 30 T 60 20 T 90 25 T 120 10 L 120 40 L 0 40 Z`}
        fill={`url(#mc-${color.replace('#','')})`}
      />
      <path
        d="M 0 35 Q 15 28, 30 30 T 60 20 T 90 25 T 120 10"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
}

function StatCard({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: React.ElementType }) {
  return (
    <div className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-slate-400 font-medium">{label}</span>
        <Icon className="w-3.5 h-3.5 text-teal-500" />
      </div>
      <div className="text-lg font-bold text-slate-800">{value}</div>
      <div className="text-[10px] text-emerald-500 font-medium">{change}</div>
    </div>
  );
}

const prescriptions = [
  { id: "RX-2431", patient: "Sarah Johnson", drug: "Amoxicillin 500mg", status: "safe", time: "2 min ago" },
  { id: "RX-2432", patient: "Michael Brown", drug: "Warfarin 5mg", status: "warning", time: "5 min ago" },
  { id: "RX-2433", patient: "Emily Davis", drug: "Metformin 850mg", status: "safe", time: "8 min ago" },
  { id: "RX-2434", patient: "James Wilson", drug: "Lisinopril 10mg", status: "danger", time: "12 min ago" },
];

const alerts = [
  { type: "critical", msg: "Warfarin + Aspirin interaction detected", time: "2m" },
  { type: "warning", msg: "Dosage exceeds recommendation for patient age", time: "5m" },
  { type: "info", msg: "New drug safety update available", time: "15m" },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 bg-transparent relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-100/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">
            Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Dashboard Preview
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Futuristic pharmacist dashboard UI mockup in a glass, modern
            dashboard experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="dashboard-shadow rounded-2xl overflow-hidden bg-slate-50 border border-slate-200"
        >
          {/* Dashboard Header */}
          <div className="bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg gradient-teal flex items-center justify-center">
                <Pill className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-bold text-slate-800">Data Dose</span>
              <span className="text-[10px] px-2 py-0.5 bg-teal-50 text-teal-600 rounded-full font-medium">Pharmacist</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <div className="w-44 h-7 bg-slate-50 rounded-lg border border-slate-200 pl-8 text-[10px] text-slate-400 flex items-center">
                  Search prescriptions...
                </div>
              </div>
              <div className="relative">
                <Bell className="w-4 h-4 text-slate-400" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              </div>
              <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-teal-600" />
              </div>
            </div>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <div className="w-48 bg-white border-r border-slate-100 p-4 hidden lg:block">
              <nav className="space-y-1">
                {[
                  { label: "Dashboard", icon: TrendingUp, active: true },
                  { label: "Prescriptions", icon: FileText, active: false },
                  { label: "Drug Checker", icon: Shield, active: false },
                  { label: "Patients", icon: User, active: false },
                  { label: "Alerts", icon: Bell, active: false },
                  { label: "Scanner", icon: ScanLine, active: false },
                ].map((item) => {
                  const IconC = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium cursor-default ${
                        item.active
                          ? "bg-teal-50 text-teal-700"
                          : "text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      <IconC className="w-3.5 h-3.5" />
                      {item.label}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-5 space-y-5 min-h-[500px]">
              {/* Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <StatCard label="Prescriptions Today" value="4,521" change="+12.5%" icon={FileText} />
                <StatCard label="Interactions Found" value="42" change="+3.2%" icon={AlertTriangle} />
                <StatCard label="Safety Score" value="98.5%" change="+0.8%" icon={Shield} />
                <StatCard label="Avg. Response" value="3.6s" change="-0.4s" icon={Clock} />
              </div>

              <div className="grid lg:grid-cols-5 gap-5">
                {/* Prescription Scanner Widget */}
                <div className="lg:col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ScanLine className="w-4 h-4 text-teal-600" />
                      <span className="text-xs font-bold text-slate-700">Prescription Scanner</span>
                    </div>
                    <button className="text-[10px] px-2.5 py-1 rounded-lg bg-teal-50 text-teal-600 font-medium">
                      Scan New
                    </button>
                  </div>
                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="text-left text-slate-400 border-b border-slate-50">
                          <th className="px-4 py-2.5 font-medium">ID</th>
                          <th className="px-4 py-2.5 font-medium">Patient</th>
                          <th className="px-4 py-2.5 font-medium">Medication</th>
                          <th className="px-4 py-2.5 font-medium">Status</th>
                          <th className="px-4 py-2.5 font-medium">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {prescriptions.map((rx) => (
                          <tr key={rx.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                            <td className="px-4 py-2.5 font-mono text-slate-600">{rx.id}</td>
                            <td className="px-4 py-2.5 text-slate-700 font-medium">{rx.patient}</td>
                            <td className="px-4 py-2.5 text-slate-600">{rx.drug}</td>
                            <td className="px-4 py-2.5">
                              <span
                                className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full ${
                                  rx.status === "safe"
                                    ? "bg-emerald-50 text-emerald-600"
                                    : rx.status === "warning"
                                    ? "bg-amber-50 text-amber-600"
                                    : "bg-red-50 text-red-600"
                                }`}
                              >
                                {rx.status === "safe" ? (
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                ) : rx.status === "warning" ? (
                                  <AlertTriangle className="w-2.5 h-2.5" />
                                ) : (
                                  <XCircle className="w-2.5 h-2.5" />
                                )}
                                {rx.status}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-slate-400">{rx.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Alerts Panel */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-teal-600" />
                      <span className="text-xs font-bold text-slate-700">Alerts Panel</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-red-50 text-red-500 rounded-full font-medium">3 new</span>
                  </div>
                  <div className="p-4 space-y-3">
                    {alerts.map((alert, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg text-xs ${
                          alert.type === "critical"
                            ? "bg-red-50/50 border border-red-100"
                            : alert.type === "warning"
                            ? "bg-amber-50/50 border border-amber-100"
                            : "bg-blue-50/50 border border-blue-100"
                        }`}
                      >
                        <AlertTriangle
                          className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                            alert.type === "critical"
                              ? "text-red-500"
                              : alert.type === "warning"
                              ? "text-amber-500"
                              : "text-blue-500"
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-slate-700 font-medium leading-snug">{alert.msg}</p>
                          <p className="text-slate-400 mt-0.5">{alert.time} ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom row: Patient Data & Charts */}
              <div className="grid lg:grid-cols-2 gap-5">
                {/* Patient Data */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-slate-700">Patient Data</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { label: "Name", value: "Sarah Johnson" },
                      { label: "Age", value: "45 years" },
                      { label: "Blood Type", value: "A+" },
                      { label: "Allergies", value: "Penicillin, Sulfa" },
                      { label: "Active Meds", value: "3 medications" },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center text-xs">
                        <span className="text-slate-400">{item.label}</span>
                        <span className="text-slate-700 font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Drug Interaction Chart */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-slate-700">Drug Interaction Results</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="bg-emerald-50 rounded-lg p-2.5 text-center">
                      <div className="text-lg font-bold text-emerald-600">85%</div>
                      <div className="text-[10px] text-emerald-500">Safe Combinations</div>
                    </div>
                    <div className="bg-red-50 rounded-lg p-2.5 text-center">
                      <div className="text-lg font-bold text-red-500">15%</div>
                      <div className="text-[10px] text-red-400">Risky Interactions</div>
                    </div>
                  </div>
                  <MiniChart />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
