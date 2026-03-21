"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, Activity, ShieldCheck, Database, Search, ChevronRight, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export default function SmartAlternatives() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setShowResults(false);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden mt-8">
      <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
          <Database className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">Smart Alternatives Engine</h3>
          <p className="text-xs text-slate-500">Find safe replacements ranked by AI</p>
        </div>
      </div>

      <div className="p-6">
        <form onSubmit={handleSearch} className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Drug to Replace</label>
            <input type="text" defaultValue="Warfarin" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Current Medications</label>
            <input type="text" defaultValue="Aspirin 81mg" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Patient Condition</label>
            <input type="text" defaultValue="Atrial Fibrillation" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Side Effect to Avoid</label>
            <input type="text" defaultValue="Major Bleeding" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          
          <div className="sm:col-span-2 pt-2">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors flex items-center justify-center gap-2">
              {isAnalyzing ? <span className="animate-pulse">Analyzing Options...</span> : "Find Safe Alternatives"}
              {!isAnalyzing && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </form>

        <AnimatePresence>
          {isAnalyzing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-8 flex flex-col items-center">
              <Activity className="w-8 h-8 text-blue-500 animate-spin mb-3" />
              <p className="text-sm text-slate-500">Querying medical knowledge graph...</p>
            </motion.div>
          )}

          {showResults && !isAnalyzing && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Ranked Alternatives</h4>
              
              {/* Option 1 */}
              <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">TOP MATCH</div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h5 className="font-bold text-emerald-800 text-lg">Apixaban (Eliquis)</h5>
                    <p className="text-xs text-emerald-600">Factor Xa Inhibitor</p>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-600 font-bold">98% Match</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
                  <div className="bg-white rounded p-2 text-center shadow-sm">
                    <span className="block text-slate-400 mb-0.5 text-[10px]">Safety Target</span>
                    <span className="font-bold text-emerald-600">Lower Bleed Risk</span>
                  </div>
                  <div className="bg-white rounded p-2 text-center shadow-sm">
                    <span className="block text-slate-400 mb-0.5 text-[10px]">Efficacy</span>
                    <span className="font-bold text-slate-700">Excellent</span>
                  </div>
                  <div className="bg-white rounded p-2 text-center shadow-sm flex flex-col items-center justify-center">
                    <span className="block text-slate-400 mb-0.5 text-[10px]">Interactions</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 inline" />
                  </div>
                </div>
              </div>

              {/* Option 2 */}
              <div className="border border-slate-200 bg-white rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h5 className="font-bold text-slate-700 text-base">Rivaroxaban (Xarelto)</h5>
                    <p className="text-xs text-slate-500">Factor Xa Inhibitor</p>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-600 font-bold">92% Match</div>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Effective alternative, but requires dosage adjustment based on renal function. Validated safe with Aspirin 81mg.
                </p>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
