"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const metrics = [
  { value: "10,000+", label: "Consultations completed" },
  { value: "98.4%", label: "Patient satisfaction" },
  { value: "500+", label: "Verified specialists" },
  { value: "8", label: "Divisions covered" },
];

const testimonials = [
  {
    name: "Nadia Islam",
    place: "Dhaka",
    text: "I booked a cardiologist for my father in under five minutes. The slot was confirmed right after payment and the video consultation was smooth.",
  },
  {
    name: "Rashed Karim",
    place: "Chattogram",
    text: "The AI assistant pointed me to a neurologist for my recurring migraines. The doctor was excellent and the prescription arrived digitally.",
  },
  {
    name: "Mitu Akter",
    place: "Sylhet",
    text: "No more waiting in long queues. I could see every doctor's fee and schedule up front, which made choosing so much easier.",
  },
];

export default function TrustSection() {
  const [index, setIndex] = useState(0);

  // প্রতি ৬ সেকেন্ডে নিজে থেকে পরেরটা
  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      6000
    );
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const current = testimonials[index];

  return (
    <section>
      {/* Metrics banner */}
      <div className="bg-teal-700 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="text-3xl font-extrabold text-white sm:text-4xl">{m.value}</p>
              <p className="mt-1 text-sm text-teal-100">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900">What Patients Say</h2>

          <div className="relative mt-10 min-h-[260px] rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <Quote size={32} className="mx-auto text-teal-300" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mt-4 text-lg leading-relaxed text-slate-700">{current.text}</p>
                <div className="mt-4 flex justify-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-3 font-semibold text-slate-900">{current.name}</p>
                <p className="text-sm text-slate-500">{current.place}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="rounded-full border border-slate-300 p-2 text-slate-600 hover:bg-slate-100"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-teal-600" : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="rounded-full border border-slate-300 p-2 text-slate-600 hover:bg-slate-100"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}