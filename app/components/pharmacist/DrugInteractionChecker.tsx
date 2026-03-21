'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Bell } from 'lucide-react';

const interactions = [
  {
    id: 1,
    drug1: 'Metformin',
    drug2: 'Lisinopril',
    severity: 'low',
    description: 'Monitor kidney function regularly',
  },
  {
    id: 2,
    drug1: 'Atorvastatin',
    drug2: 'Aspirin',
    severity: 'medium',
    description: 'Increased risk of bleeding',
  },
  {
    id: 3,
    drug1: 'Metformin',
    drug2: 'Contrast dye',
    severity: 'high',
    description: 'Risk of lactic acidosis',
  },
];

const severityConfig = {
  low: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: '⚪' },
  medium: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', icon: '🟡' },
  high: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: '🔴' },
};

export default function DrugInteractionChecker() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card-strong rounded-xl p-8"
      id="interactions"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Drug Interaction Analysis</h2>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="text-2xl"
        >
          ⚗️
        </motion.div>
      </div>

      <div className="space-y-4">
        {interactions.map((interaction, i) => {
          const config = severityConfig[interaction.severity as keyof typeof severityConfig];
          return (
            <motion.div
              key={interaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ x: 4 }}
              className={`${config.bg} border ${config.border} rounded-lg p-4`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl mt-1">{config.icon}</div>
                <div className="flex-1">
                  <p className={`font-semibold ${config.text}`}>
                    {interaction.drug1} + {interaction.drug2}
                  </p>
                  <p className="text-sm text-slate-700 mt-1">{interaction.description}</p>
                  <div className="flex gap-2 mt-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${config.text} bg-white/50`}>
                      {interaction.severity.toUpperCase()} RISK
                    </span>
                  </div>
                </div>
                <Bell className={`w-5 h-5 ${config.text}`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gradient-teal-light rounded-lg border border-teal-200">
        <div className="flex gap-3">
          <CheckCircle className="w-5 h-5 text-teal-700 flex-shrink-0" />
          <div>
            <p className="font-semibold text-teal-900">Safety Recommendation</p>
            <p className="text-sm text-teal-800 mt-1">
              Overall risk: MODERATE. Recommend patient counseling on diet and hydration.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
