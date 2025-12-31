"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Activity } from "lucide-react";
import clsx from "clsx";

export default function Act2_Statistics({ onComplete }: { onComplete: () => void }) {
    const [mean, setMean] = useState(50);
    const [variance, setVariance] = useState(15);
    const [showRegression, setShowRegression] = useState(false);

    // Generate bell curve points
    const points = Array.from({ length: 40 }, (_, i) => {
        const x = i * 2.5; // 0 to 100
        // Normal Distribution Formula: (1 / (σ * √2π)) * e^(-(x-μ)^2 / 2σ^2)
        // Simplified for visual:
        const y = Math.exp(-Math.pow(x - mean, 2) / (2 * Math.pow(variance, 2))) * 100;
        return { x, y };
    });

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12">

            <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
                    <Activity className="text-blue-500" />
                    Act 2: The Shape of Uncertainty
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Statistics is the grammar of data. We don&apos;t deal in certainties, we deal in distributions.
                    <br />
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                        Interactive: Reshape reality by moving the Mean (Center) and Variance (Spread).
                    </span>
                </p>
            </div>

            {/* Interactive Graph Area */}
            <div className="w-full h-80 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 relative overflow-hidden flex items-end justify-center p-8">

                {/* Bars */}
                <div className="flex items-end gap-1 h-full w-full justify-center">
                    {points.map((p, i) => (
                        <motion.div
                            key={i}
                            layout
                            className="bg-blue-500/80 rounded-t-sm w-full max-w-[12px]"
                            animate={{
                                height: `${p.y}%`,
                                backgroundColor: showRegression ? "#94a3b8" : "#3b82f6"
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        />
                    ))}
                </div>

                {/* Regression Line Overlay */}
                {showRegression && (
                    <motion.div
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        className="absolute inset-0 pointer-events-none"
                    >
                        <svg className="w-full h-full">
                            <line x1="0" y1="100%" x2="100%" y2="20%" stroke="red" strokeWidth="4" strokeDasharray="10,5" />
                        </svg>
                    </motion.div>
                )}

                {/* Grid Lines */}
                <div className="absolute inset-0 pointer-events-none border-b border-l border-gray-300 dark:border-gray-600 m-8 opacity-20" />
            </div>

            {/* Controls */}
            <div className="w-full max-w-lg bg-gray-50 dark:bg-gray-800/50 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-8">

                <div className="space-y-4">
                    <div className="flex justify-between font-bold text-sm text-gray-700 dark:text-gray-300">
                        <label>Mean (μ) - The Center</label>
                        <span>{mean}</span>
                    </div>
                    <input
                        type="range" min="20" max="80"
                        value={mean} onChange={(e) => setMean(Number(e.target.value))}
                        className="w-full accent-blue-600"
                    />
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between font-bold text-sm text-gray-700 dark:text-gray-300">
                        <label>Variance (σ) - The Spread</label>
                        <span>{variance}</span>
                    </div>
                    <input
                        type="range" min="5" max="30"
                        value={variance} onChange={(e) => setVariance(Number(e.target.value))}
                        className="w-full accent-purple-600"
                    />
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Advanced Concept:</span>
                    <button
                        onClick={() => setShowRegression(!showRegression)}
                        className={clsx(
                            "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all",
                            showRegression
                                ? "bg-red-100 text-red-700 ring-2 ring-red-400"
                                : "bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300"
                        )}
                    >
                        <TrendingUp size={16} />
                        Toggle Regression
                    </button>
                </div>

            </div>

            {/* Next Step */}
            <div className="flex justify-center pt-8">
                <button
                    onClick={onComplete}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-transform hover:scale-105 shadow-xl"
                >
                    Learn to Visualize This
                </button>
            </div>
        </div>
    );
}
