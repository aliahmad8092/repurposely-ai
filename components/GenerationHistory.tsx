"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ContentGeneration } from "@/lib/firebase/firestore";
import { Platform } from "@/lib/types";
import { useState } from "react";
import { Timestamp } from "firebase/firestore";

interface GenerationHistoryProps {
  history: ContentGeneration[];
  loading: boolean;
  platforms: Platform[];
}

export default function GenerationHistory({
  history,
  loading,
  platforms,
}: GenerationHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getPlatformInfo = (platformId: string) => {
    return platforms.find((p) => p.id === platformId);
  };

  const formatDate = (date: Timestamp | Date) => {
    const d = date instanceof Timestamp ? date.toDate() : date;
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(d);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Generation History
        </h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Generation History
      </h2>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">📚</div>
          <p className="text-slate-600">
            Your generation history will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {history.map((generation, index) => {
              const isExpanded = expandedId === generation.id;

              return (
                <motion.div
                  key={generation.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="border-2 border-slate-200 rounded-lg overflow-hidden hover:border-primary-300 transition-colors"
                >
                  <button
                    onClick={() => toggleExpand(generation.id!)}
                    className="w-full p-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-500 mb-1">
                          {formatDate(generation.createdAt)}
                        </p>
                        <p className="text-slate-700 line-clamp-2">
                          {generation.originalContent}
                        </p>
                        <div className="flex gap-2 mt-2 flex-wrap">
                          {generation.platforms.map((platformId) => {
                            const platform = getPlatformInfo(platformId);
                            return (
                              <span
                                key={platformId}
                                className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium"
                              >
                                {platform?.icon} {platform?.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <svg
                          className={`w-5 h-5 text-slate-400 transition-transform ${
                            isExpanded ? "transform rotate-180" : ""
                          }`}
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-slate-200 bg-slate-50"
                      >
                        <div className="p-4 space-y-4">
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2">
                              Original Content:
                            </h4>
                            <p className="text-sm text-slate-700 bg-white p-3 rounded border border-slate-200">
                              {generation.originalContent}
                            </p>
                          </div>

                          {generation.generatedContent.map((content) => {
                            const platform = getPlatformInfo(content.platform);
                            return (
                              <div key={content.platform}>
                                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                  <span>{platform?.icon}</span>
                                  {platform?.name}
                                </h4>
                                <div className="text-sm text-slate-700 bg-white p-3 rounded border border-slate-200">
                                  <pre className="whitespace-pre-wrap font-sans">
                                    {content.content}
                                  </pre>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
