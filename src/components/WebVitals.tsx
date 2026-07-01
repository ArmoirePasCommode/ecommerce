"use client";

import { useReportWebVitals } from "next/web-vitals";

const THRESHOLDS: Record<string, { good: number; poor: number }> = {
  LCP: { good: 2500, poor: 4000 },
  CLS: { good: 0.1, poor: 0.25 },
  INP: { good: 200, poor: 500 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
};

function getRating(name: string, value: number): "good" | "needs-improvement" | "poor" {
  const threshold = THRESHOLDS[name];
  if (!threshold) return "good";
  if (value <= threshold.good) return "good";
  if (value <= threshold.poor) return "needs-improvement";
  return "poor";
}

export default function WebVitals() {
  useReportWebVitals((metric) => {
    const rating = metric.rating ?? getRating(metric.name, metric.value);

    console.log(`[Web Vitals] ${metric.name}:`, {
      value: metric.value,
      rating,
      id: metric.id,
      label: metric.label,
    });

    if (rating === "poor") {
      console.warn(
        `[Web Vitals] Performance issue detected — ${metric.name} is ${metric.value}${metric.label === "web-vital" && metric.name !== "CLS" ? "ms" : ""} (poor). This is likely the worst metric to address first.`
      );
    }
  });

  return null;
}
