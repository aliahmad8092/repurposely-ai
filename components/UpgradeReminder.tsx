"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function UpgradeReminder() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="card bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border-2 border-indigo-200 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full blur-3xl opacity-30 -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 -ml-20 -mb-20"></div>

      <div className="relative z-10">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
          You've Used Your Free Trial! 🎉
        </h3>

        {/* Message */}
        <p className="text-center text-slate-700 mb-2 max-w-lg mx-auto">
          We hope you enjoyed exploring <span className="font-semibold text-indigo-600">Repurposely AI</span>! 
          Your trial credits have been used.
        </p>

        <p className="text-center text-slate-600 mb-8 max-w-lg mx-auto text-sm">
          To continue creating amazing content for multiple platforms, 
          please choose a plan that works best for you. We'd love to have you on board! 💜
        </p>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg">
            <div className="text-2xl mb-2">🚀</div>
            <div className="text-sm font-semibold text-slate-800">Unlimited Generations</div>
            <div className="text-xs text-slate-600 mt-1">Create as much as you need</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg">
            <div className="text-2xl mb-2">🎨</div>
            <div className="text-sm font-semibold text-slate-800">Brand Voice Memory</div>
            <div className="text-xs text-slate-600 mt-1">Consistent content every time</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-sm font-semibold text-slate-800">Priority Support</div>
            <div className="text-xs text-slate-600 mt-1">We're here to help you</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard/pricing"
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 text-center cursor-pointer transform hover:scale-105"
          >
            ✨ View Pricing Plans
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg border-2 border-slate-200 hover:border-slate-300 transition-all duration-200 text-center cursor-pointer"
          >
            Maybe Later
          </Link>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-slate-500 mt-6">
          💡 <span className="font-medium">Pro tip:</span> Most users save 10+ hours per week with a paid plan!
        </p>
      </div>
    </motion.div>
  );
}
