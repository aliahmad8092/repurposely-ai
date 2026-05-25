"use client";

import { motion } from "framer-motion";

interface ContentInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function ContentInput({
  value,
  onChange,
  disabled,
}: ContentInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <label className="block text-lg font-semibold text-slate-900 mb-3">
        Your Content
      </label>
      <p className="text-sm text-slate-600 mb-4">
        Paste your long-form content (article, blog post, script, etc.)
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full h-64 px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all duration-200 resize-none"
        placeholder="Paste your content here... (minimum 50 characters)"
      />
      <div className="mt-2 text-right text-sm text-slate-500">
        {value.length} characters
        {value.length > 0 && value.length < 50 && (
          <span className="text-amber-600 ml-2">
            (min. 50 characters required)
          </span>
        )}
      </div>
    </motion.div>
  );
}
