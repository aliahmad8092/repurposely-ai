"use client";

import { useState, useEffect } from "react";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { motion, AnimatePresence } from "framer-motion";
import { getUserGenerations } from "@/lib/firebase/firestore";
import { PLATFORMS } from "@/lib/types";
import { useToast } from "@/contexts/ToastContext";
import type { ContentGeneration } from "@/lib/firebase/firestore";
import { Timestamp } from "firebase/firestore";

export default function HistoryPage() {
  const { user, loading: authLoading } = useProtectedRoute();
  const { showToast } = useToast();

  const [history, setHistory] = useState<ContentGeneration[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<ContentGeneration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  useEffect(() => {
    filterHistory();
  }, [searchQuery, selectedPlatformFilter, history]);

  const loadHistory = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const generations = await getUserGenerations(user.uid);
      setHistory(generations);
      setFilteredHistory(generations);
    } catch (err) {
      console.error("Failed to load history:", err);
      showToast("Failed to load generation history", "error");
    } finally {
      setLoading(false);
    }
  };

  const filterHistory = () => {
    let filtered = [...history];

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter((gen) =>
        gen.originalContent.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Platform filter
    if (selectedPlatformFilter !== "all") {
      filtered = filtered.filter((gen) =>
        gen.platforms.includes(selectedPlatformFilter)
      );
    }

    setFilteredHistory(filtered);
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

  const getPlatformInfo = (platformId: string) => {
    return PLATFORMS.find((p) => p.id === platformId);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Content copied to clipboard!", "success");
    } catch (err) {
      console.error("Failed to copy:", err);
      showToast("Failed to copy content", "error");
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Generation History
          </h1>
          <p className="text-slate-600">
            View and manage all your content generations
          </p>
        </div>

        {/* Search & Filter */}
        <div className="card mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Search Content
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by keywords..."
                  className="input-field pl-10"
                />
                <svg
                  className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Platform Filter */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Filter by Platform
              </label>
              <select
                value={selectedPlatformFilter}
                onChange={(e) => setSelectedPlatformFilter(e.target.value)}
                className="input-field cursor-pointer"
              >
                <option value="all">All Platforms</option>
                {PLATFORMS.map((platform) => (
                  <option key={platform.id} value={platform.id}>
                    {platform.icon} {platform.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-slate-600">
            Showing {filteredHistory.length} of {history.length} generations
          </div>
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-4">
              {searchQuery || selectedPlatformFilter !== "all" ? "🔍" : "📚"}
            </div>
            <p className="text-slate-600">
              {searchQuery || selectedPlatformFilter !== "all"
                ? "No generations match your search"
                : "Your generation history will appear here"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {filteredHistory.map((generation, index) => {
                const isExpanded = expandedId === generation.id;

                return (
                  <motion.div
                    key={generation.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="card hover:shadow-xl transition-shadow"
                  >
                    <button
                      onClick={() => toggleExpand(generation.id!)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-slate-500 mb-2">
                            {formatDate(generation.createdAt)}
                          </p>
                          <p className="text-slate-700 line-clamp-2 mb-3">
                            {generation.originalContent}
                          </p>
                          <div className="flex gap-2 flex-wrap">
                            {generation.platforms.map((platformId) => {
                              const platform = getPlatformInfo(platformId);
                              return (
                                <span
                                  key={platformId}
                                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium"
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
                            <path d="M19 9l-7 7-7-7" />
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
                          className="mt-4 pt-4 border-t border-slate-200 space-y-4"
                        >
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2">
                              Original Content:
                            </h4>
                            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-200">
                              {generation.originalContent}
                            </p>
                          </div>

                          {generation.generatedContent.map((content) => {
                            const platform = getPlatformInfo(content.platform);
                            return (
                              <div key={content.platform}>
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                                    <span>{platform?.icon}</span>
                                    {platform?.name}
                                  </h4>
                                  <button
                                    onClick={() => copyToClipboard(content.content)}
                                    className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
                                  >
                                    Copy
                                  </button>
                                </div>
                                <div className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-200">
                                  <pre className="whitespace-pre-wrap font-sans">
                                    {content.content}
                                  </pre>
                                </div>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}