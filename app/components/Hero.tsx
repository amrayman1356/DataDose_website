"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

function AICapsuleIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative w-full max-w-lg mx-auto"
    >
      <svg viewBox="0 0 500 500" className="w-full h-auto animate-float" xmlns="http://www.w3.org/2000/svg">
        {/* Background glow */}
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="capsuleGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="50%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
          <linearGradient id="capsuleGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0fdfa" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ccfbf1" />
          </linearGradient>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background glow circle */}
        <circle cx="250" cy="250" r="200" fill="url(#bgGlow)" />

        {/* Circuit board lines */}
        <g stroke="url(#circuitGrad)" strokeWidth="1.5" fill="none" opacity="0.5">
          <path d="M 120 180 L 180 180 L 180 140 L 220 140" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M 280 140 L 320 140 L 320 180 L 380 180" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M 150 320 L 200 320 L 200 360 L 250 360" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2.5s" repeatCount="indefinite" />
          </path>
          <path d="M 250 360 L 300 360 L 300 320 L 350 320" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2.5s" repeatCount="indefinite" />
          </path>
          <path d="M 100 250 L 140 250 L 140 220 L 170 220" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="80" to="0" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M 330 280 L 360 280 L 360 250 L 400 250" strokeDasharray="4,4">
            <animate attributeName="stroke-dashoffset" from="80" to="0" dur="2s" repeatCount="indefinite" />
          </path>
        </g>

        {/* Circuit nodes */}
        <g fill="#14b8a6" opacity="0.6">
          <circle cx="120" cy="180" r="4">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="380" cy="180" r="4">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="0.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="150" cy="320" r="4">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="350" cy="320" r="4">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="100" cy="250" r="3">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="400" cy="250" r="3">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin="0.9s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Main capsule - teal half */}
        <g filter="url(#glow)">
          <rect x="170" y="180" width="80" height="140" rx="40" fill="url(#capsuleGrad1)" />
          {/* Capsule shine */}
          <ellipse cx="195" cy="230" rx="12" ry="40" fill="white" opacity="0.2" />
        </g>

        {/* Main capsule - white half */}
        <g filter="url(#glow)">
          <rect x="250" y="180" width="80" height="140" rx="40" fill="url(#capsuleGrad2)" stroke="#e2e8f0" strokeWidth="0.5" />
          <ellipse cx="275" cy="230" rx="12" ry="40" fill="white" opacity="0.3" />
        </g>

        {/* Capsule divider line */}
        <line x1="250" y1="185" x2="250" y2="315" stroke="#0d9488" strokeWidth="1.5" opacity="0.3" />

        {/* Circuit pattern on capsule */}
        <g stroke="#ffffff" strokeWidth="1" opacity="0.4" fill="none">
          <path d="M 200 210 L 200 230 L 220 230" />
          <path d="M 200 260 L 220 260 L 220 280" />
          <circle cx="220" cy="230" r="2" fill="white" />
          <circle cx="220" cy="280" r="2" fill="white" />
        </g>
        <g stroke="#0d9488" strokeWidth="1" opacity="0.3" fill="none">
          <path d="M 280 210 L 280 230 L 300 230" />
          <path d="M 280 260 L 300 260 L 300 280" />
          <circle cx="300" cy="230" r="2" fill="#0d9488" />
          <circle cx="300" cy="280" r="2" fill="#0d9488" />
        </g>

        {/* AI Label */}
        <rect x="215" y="235" width="70" height="30" rx="15" fill="rgba(20,184,166,0.15)" stroke="#14b8a6" strokeWidth="1" />
        <text x="250" y="255" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">AI</text>

        {/* Floating medical icons */}
        {/* Top-left: Shield icon */}
        <g transform="translate(130, 130)" opacity="0.7">
          <rect width="36" height="36" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="1" />
          <path d="M 18 8 L 10 12 L 10 20 C 10 24 14 27 18 28 C 22 27 26 24 26 20 L 26 12 Z" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
          <path d="M 15 19 L 17 21 L 22 16" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
          <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3s" repeatCount="indefinite" />
        </g>

        {/* Top-right: Brain/AI icon */}
        <g transform="translate(340, 120)" opacity="0.7">
          <rect width="40" height="40" rx="12" fill="white" stroke="#e2e8f0" strokeWidth="1" />
          <text x="20" y="26" textAnchor="middle" fill="#14b8a6" fontSize="18" fontWeight="600">⚕</text>
          <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3.5s" repeatCount="indefinite" />
        </g>

        {/* Bottom-left: Pill bottle */}
        <g transform="translate(100, 290)" opacity="0.7">
          <rect width="36" height="36" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="12" y="10" width="12" height="4" rx="1" fill="#14b8a6" />
          <rect x="10" y="14" width="16" height="14" rx="3" fill="#14b8a6" opacity="0.7" />
          <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.8s" repeatCount="indefinite" />
        </g>

        {/* Right: DNA helix hint */}
        <g transform="translate(370, 260)" opacity="0.7">
          <rect width="36" height="36" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="1" />
          <path d="M 14 10 Q 22 16 14 22 Q 22 28 14 28" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
          <path d="M 22 10 Q 14 16 22 22 Q 14 28 22 28" fill="none" stroke="#0d9488" strokeWidth="1.5" />
          <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3.2s" repeatCount="indefinite" />
        </g>

        {/* Scattered dots decoration */}
        <g fill="#14b8a6" opacity="0.2">
          <circle cx="160" cy="160" r="2" />
          <circle cx="340" cy="160" r="2" />
          <circle cx="140" cy="270" r="1.5" />
          <circle cx="360" cy="350" r="1.5" />
          <circle cx="200" cy="370" r="2" />
          <circle cx="300" cy="150" r="1.5" />
        </g>
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-transparent pt-16 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-mint-200/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold mb-6 tracking-wide"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            AI-POWERED CLINICAL DECISION SUPPORT
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
            Smart Clinical Decision Support for{" "}
            <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">
              Safer Prescriptions
            </span>
          </h1>

          <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-xl">
            A modern AI-powered clinical decision support system that helps
            doctors and pharmacists analyze prescriptions, detect drug
            interactions, and suggest safer alternatives.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#"
              className="inline-flex items-center gap-2 gradient-teal text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-shadow text-sm"
            >
              <Play className="w-4 h-4" />
              Get a Demo
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#features"
              className="inline-flex items-center gap-2 bg-white text-slate-700 font-semibold px-7 py-3.5 rounded-full shadow-md border border-slate-200 hover:border-teal-300 hover:text-teal-600 transition-all text-sm"
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex items-center gap-6 text-slate-400 text-xs">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              HIPAA Compliant
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              FDA Ready
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              99.9% Uptime
            </div>
          </div>
        </motion.div>

        {/* Right: Illustration */}
        <AICapsuleIllustration />
      </div>
    </section>
  );
}
