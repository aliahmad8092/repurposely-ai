"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { APP_CONFIG } from "@/lib/config/app";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  const features = [
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Generate content for multiple platforms in seconds",
    },
    {
      icon: "🎯",
      title: "Platform Optimized",
      description: "Content tailored for each platform's best practices",
    },
    {
      icon: "🧠",
      title: "AI Powered",
      description: "Advanced AI that understands context and tone",
    },
    {
      icon: "📊",
      title: "Full History",
      description: "Access and reuse all your generated content",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Link 
                href="/" 
                className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
              >
                {APP_CONFIG.name}
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/pricing"
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Plans
                <span className="ml-1 px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                  Free Trial
                </span>
              </Link>
              <Link
                href="/auth/login"
                className="text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
              >
                Sign In
              </Link>
              <Link href="/auth/register" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              {APP_CONFIG.tagline.split('.')[0]}.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
                {APP_CONFIG.tagline.split('.')[1]}.
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              {APP_CONFIG.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register" className="btn-primary text-lg">
                Start For Free
              </Link>
              <Link href="/auth/login" className="btn-secondary text-lg">
                Sign In
              </Link>
            </div>
          </motion.div>

          {/* Platform Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 flex flex-wrap justify-center gap-6 text-sm"
          >
            {[
              "📸 Instagram",
              "💼 LinkedIn",
              "🐦 Twitter/X",
              "📧 Email",
              "📝 Blog",
            ].map((platform) => (
              <div
                key={platform}
                className="px-6 py-3 bg-white rounded-full shadow-md border border-slate-200"
              >
                {platform}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Repurposely AI?
            </h2>
            <p className="text-xl text-slate-600">
              Stop wasting time manually adapting content for each platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-hover text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="card bg-gradient-to-br from-primary-600 to-purple-600 text-white text-center"
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to 10x your content reach?
            </h2>
            <p className="text-xl mb-8 text-primary-50">
              Join creators and agencies saving hours every week
            </p>
            <Link
              href="/auth/register"
              className="inline-block px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Get Started Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-600">
          <p>&copy; 2026 Repurposely AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
