"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  testimonial: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Content Marketing Manager",
    company: "TechFlow Inc",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    testimonial: "Repurposely AI has transformed how we create content. What used to take our team 4 hours now takes 10 minutes. The ROI is incredible!",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Founder & CEO",
    company: "Growth Labs",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    testimonial: "This tool is a game-changer for agencies. We've scaled our content output by 300% without hiring additional writers. Absolutely essential.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Thompson",
    role: "Social Media Strategist",
    company: "Digital Spark",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    testimonial: "The brand voice consistency is impressive. Every platform gets content that feels native while maintaining our unique tone. Worth every penny.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Park",
    role: "Head of Marketing",
    company: "SaaS Ventures",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    testimonial: "Finally, an AI tool that actually understands context! The multi-platform generation saves us 15+ hours per week. Highly recommend.",
    rating: 5,
  },
  {
    id: 5,
    name: "Jessica Williams",
    role: "Content Creator",
    company: "Creative Studio",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    testimonial: "As a solo creator, this gives me the output of an entire team. The quality is consistently high and the time savings are life-changing.",
    rating: 5,
  },
  {
    id: 6,
    name: "Alex Kumar",
    role: "Digital Marketing Director",
    company: "Innovate Corp",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    testimonial: "We tested 5 different AI content tools. Repurposely AI won hands down. The structured templates and brand memory make all the difference.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  // Get visible testimonials (show 3 on desktop, 1 on mobile)
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % TESTIMONIALS.length;
      visible.push(TESTIMONIALS[index]);
    }
    return visible;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Loved by Creators & Teams Worldwide
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Join thousands of content creators who save hours every week
          </p>
        </motion.div>

        {/* Testimonials Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12">
          {visibleTestimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-hover"
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>

        {/* Testimonials Carousel - Mobile */}
        <div className="md:hidden mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={TESTIMONIALS[currentIndex].id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="card-hover"
            >
              <TestimonialCard testimonial={TESTIMONIALS[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-6">
          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            className="p-3 rounded-full bg-white border-2 border-slate-200 hover:border-primary-500 hover:bg-primary-50 transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-5 h-5 text-slate-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  index === currentIndex
                    ? "w-8 bg-primary-600"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white border-2 border-slate-200 hover:border-primary-500 hover:bg-primary-50 transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <svg
              className="w-5 h-5 text-slate-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">10k+</div>
            <div className="text-slate-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">500k+</div>
            <div className="text-slate-600">Content Generated</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">4.9/5</div>
            <div className="text-slate-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">15hrs</div>
            <div className="text-slate-600">Saved Per Week</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-slate-700 mb-6 flex-grow leading-relaxed">
        "{testimonial.testimonial}"
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-slate-900">{testimonial.name}</div>
          <div className="text-sm text-slate-600">
            {testimonial.role} at {testimonial.company}
          </div>
        </div>
      </div>
    </div>
  );
}