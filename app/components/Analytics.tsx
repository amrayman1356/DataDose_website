"use client";

import { motion } from "framer-motion";
import { BarChart3, Activity, ShieldCheck, Stethoscope } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const stats = [
  {
    icon: BarChart3,
    label: "Prescriptions Analyzed",
    value: "12,847",
    change: "+18.2%",
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: Activity,
    label: "Interaction Alerts",
    value: "1,284",
    change: "+5.7%",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: ShieldCheck,
    label: "Safety Score",
    value: "98.5%",
    change: "+0.8%",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Stethoscope,
    label: "Clinical Activity",
    value: "3,621",
    change: "+12.3%",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
];

const barData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  datasets: [
    {
      label: "Prescriptions",
      data: [1200, 1900, 1500, 2200, 1800, 2500, 2100],
      backgroundColor: "rgba(20, 184, 166, 0.7)",
      borderRadius: 6,
      borderSkipped: false,
    },
    {
      label: "Alerts",
      data: [150, 230, 180, 310, 220, 280, 190],
      backgroundColor: "rgba(245, 158, 11, 0.6)",
      borderRadius: 6,
      borderSkipped: false,
    },
  ],
};

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        boxWidth: 12,
        boxHeight: 12,
        borderRadius: 3,
        useBorderRadius: true,
        padding: 20,
        font: { size: 11, family: "Inter" },
        color: "#64748b",
      },
    },
    tooltip: {
      backgroundColor: "#0f172a",
      titleFont: { size: 11, family: "Inter" },
      bodyFont: { size: 11, family: "Inter" },
      padding: 10,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { size: 11, family: "Inter" }, color: "#94a3b8" },
    },
    y: {
      grid: { color: "#f1f5f9" },
      ticks: { font: { size: 11, family: "Inter" }, color: "#94a3b8" },
    },
  },
};

const doughnutData = {
  labels: ["Safe", "Moderate Risk", "High Risk", "Critical"],
  datasets: [
    {
      data: [70, 15, 10, 5],
      backgroundColor: [
        "rgba(16, 185, 129, 0.8)",
        "rgba(245, 158, 11, 0.8)",
        "rgba(239, 68, 68, 0.7)",
        "rgba(139, 92, 246, 0.7)",
      ],
      borderWidth: 0,
      cutout: "65%",
    },
  ],
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom" as const,
      labels: {
        boxWidth: 10,
        boxHeight: 10,
        borderRadius: 2,
        useBorderRadius: true,
        padding: 15,
        font: { size: 11, family: "Inter" },
        color: "#64748b",
      },
    },
    tooltip: {
      backgroundColor: "#0f172a",
      titleFont: { size: 11, family: "Inter" },
      bodyFont: { size: 11, family: "Inter" },
      padding: 10,
      cornerRadius: 8,
    },
  },
};

export default function Analytics() {
  return (
    <section id="analytics" className="py-24 bg-transparent relative">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-100/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">
            Insights
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Analytics Section
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Modern healthcare dashboard with intuitive charts and active
            analytics for clinical monitoring.
          </p>
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card rounded-2xl p-5 group cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-extrabold text-slate-800 mb-0.5">{stat.value}</div>
                <div className="text-xs text-slate-500 mb-1">{stat.label}</div>
                <span className="text-xs font-semibold text-emerald-500">{stat.change}</span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-5 gap-6"
        >
          {/* Bar chart */}
          <div className="lg:col-span-3 glass-card-strong rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4">
              Prescriptions & Alerts Overview
            </h3>
            <div className="h-72">
              <Bar data={barData} options={barOptions} />
            </div>
          </div>

          {/* Doughnut chart */}
          <div className="lg:col-span-2 glass-card-strong rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4">
              Safety Compliance
            </h3>
            <div className="h-72 flex items-center justify-center">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
