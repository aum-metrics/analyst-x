"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

// Simulating House Price Data (Size sq ft vs Price)
// Normalized 0-100 space for simplicity
const DATA_POINTS = [
    { x: 10, y: 20 },
    { x: 30, y: 40 },
    { x: 50, y: 55 },
    { x: 70, y: 90 },
    { x: 90, y: 85 },
];

export default function Act1_MachineLearning({ onComplete }: { onComplete: () => void }) {
    // m = slope, b = intercept
    const [m, setM] = useState(0.5);
    const [b, setB] = useState(10);
    const [loss, setLoss] = useState(0);
    const [showLearning, setShowLearning] = useState(false);
    const [showDeepDive, setShowDeepDive] = useState(false);

    // Calculate Loss (Mean Squared Error)
    useEffect(() => {
        let totalError = 0;
        DATA_POINTS.forEach(p => {
            const predY = m * p.x + b;
            totalError += Math.pow(p.y - predY, 2);
        });
        setLoss(Math.round(totalError / DATA_POINTS.length));
    }, [m, b]);

    const simulateTraining = () => {
        setShowLearning(true);
        let currentM = m;
        let currentB = b;
        let iter = 0;

        const trainInterval = setInterval(() => {
            // Simple Gradient Descent Approximation (moving towards best fit approx m=0.9, b=5)
            const targetM = 0.92;
            const targetB = 5;

            currentM = currentM + (targetM - currentM) * 0.1;
            currentB = currentB + (targetB - currentB) * 0.1;

            setM(currentM);
            setB(currentB);

            iter++;
            if (iter > 50) {
                clearInterval(trainInterval);
            }
        }, 50);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 1: Learning from Data</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    Instead of rules, we give the machine data and ask it to find the pattern. <br />
                    <strong>Adjust the line to minimize the Error (Loss).</strong>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">

                {/* Visualization Canvas */}
                <div className="md:col-span-2 aspect-video bg-white dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-800 relative overflow-hidden shadow-inner">
                    {/* SVG Overlay */}
                    <svg className="w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
                        {/* Grid Lines (Subtle) */}
                        <line x1="0" y1="100" x2="100" y2="100" stroke="currentColor" strokeWidth="1" className="text-gray-300" />
                        <line x1="0" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="1" className="text-gray-300" />

                        {/* The Residuals (Red Lines showing error) */}
                        {DATA_POINTS.map((p, i) => {
                            const predY = m * p.x + b;
                            return (
                                <motion.line
                                    key={`err - ${i} `}
                                    x1={p.x} y1={100 - p.y}
                                    x2={p.x} y2={100 - predY}
                                    stroke="#ef4444"
                                    strokeWidth="1"
                                    strokeDasharray="2 2"
                                    initial={false}
                                    animate={{ x1: p.x, y1: 100 - p.y, x2: p.x, y2: 100 - predY }}
                                />
                            );
                        })}

                        {/* The Model (Blue Line) */}
                        <motion.line
                            x1="0" y1={100 - b}
                            x2="100" y2={100 - (m * 100 + b)}
                            stroke="#6366f1"
                            strokeWidth="2"
                            initial={false}
                            animate={{ x1: 0, y1: 100 - b, x2: 100, y2: 100 - (m * 100 + b) }}
                        />

                        {/* Data Points */}
                        {DATA_POINTS.map((p, i) => (
                            <circle key={i} cx={p.x} cy={100 - p.y} r="2" className="fill-gray-900 dark:fill-white" />
                        ))}
                    </svg>

                    <div className="absolute top-2 left-4 text-xs font-mono text-gray-400">
                        Model: y = {m.toFixed(2)}x + {b.toFixed(1)}
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col justify-center gap-6">

                    {/* Loss Meter */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
                        <div className="text-sm font-semibold text-gray-500 mb-1">Current Loss (Error)</div>
                        <motion.div
                            className={clsx("text-4xl font-black font-mono", loss < 100 ? "text-green-500" : "text-gray-800 dark:text-white")}
                            animate={{ scale: loss < 100 ? [1, 1.2, 1] : 1 }}
                        >
                            {loss}
                        </motion.div>
                        {loss < 100 && <div className="text-xs text-green-600 mt-2 font-medium">Great fit!</div>}
                    </div>

                    {/* Sliders */}
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase flex justify-between">
                                <span>Patterns (Slope)</span>
                            </label>
                            <input
                                type="range"
                                min="0" max="2" step="0.01"
                                value={m}
                                onChange={(e) => setM(parseFloat(e.target.value))}
                                disabled={showLearning}
                                className="w-full mt-2 accent-indigo-600 cursor-pointer"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase flex justify-between">
                                <span>Bias (Intercept)</span>
                            </label>
                            <input
                                type="range"
                                min="0" max="50" step="1"
                                value={b}
                                onChange={(e) => setB(parseFloat(e.target.value))}
                                disabled={showLearning}
                                className="w-full mt-2 accent-indigo-600 cursor-pointer"
                            />
                        </div>
                    </div>

                    {!showLearning && loss > 200 && (
                        <button
                            onClick={simulateTraining}
                            className="w-full py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
                        >
                            <TrendingDown size={16} />
                            Let Machine Optimize
                        </button>
                    )}

                </div>
            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 1: Machine Learning & Gradient Descent"
                codeSnippet={{
                    language: "python",
                    label: "Linear Regression (Scikit-Learn)",
                    code: `import numpy as np
from sklearn.linear_model import LinearRegression

# 1. The Data (Experience)
# Hours Studied (X) -> Test Score (y)
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([50, 60, 70, 80, 90])

# 2. The Model (The Student)
model = LinearRegression()

# 3. Training (Fitting the Line)
# This minimizes the error (Loss) between prediction and reality.
model.fit(X, y)

# 4. Prediction
# "If I study 6 hours, what will I get?"
prediction = model.predict([[6]])
print(prediction) 
# Output: [100.]`
                }}
                realWorld={{
                    label: "The Trillion Dollar Line",
                    description: "This simple concept (Regression) powers the world economy. Zillow uses it to price 100M+ homes (Zestimate). Uber uses it to predict your ETA. Wall Street uses it to price options. It's all just 'fitting a line to history'.",
                    examples: ["Dynamic Pricing (Uber/AirBnB)", "Credit Limits", "Inventory Forecasting"]
                }}
                analogy={{
                    label: "Minimizing Discomfort",
                    description: "Imagine trying to make one size of shirt that fits a crowd. You can't fit everyone perfectly (Loss = 0). You adjust the dimensions (Parameters) until the total discomfort (Error) is lowest for everything. That's training."
                }}
                technical={{
                    label: "Gradient Descent (The Engine)",
                    description: "How does the machine 'learn'? It calculates the Error (Loss), calculates the slope (Gradient) of that error, and takes a tiny step downhill. Repeat 10,000 times. It's like walking down a misty mountain by feeling the slope with your feet."
                }}
                research={{
                    label: "Legendre & Gauss (1805)",
                    description: "The math behind this (Least Squares) isn't new; it's from 1805! What's changed is COMPUTE. We can now run this optimization on billions of data points in milliseconds using parallel processors."
                }}
                landscape={{
                    label: "When to use ML vs GenAI",
                    description: "For structured tabular data (Excel sheets), traditional ML (XGBoost/LightGBM) still beats GenAI/Deep Learning! It's faster, cheaper, and more explainable. Don't use a cannon (LLM) to kill a mosquito (Spreadsheet prediction)."
                }}
                techStack={{
                    label: "The Industry Standard",
                    description: "Python is the language of ML. Libraries: `scikit-learn` (The Swiss Army Knife), `XGBoost` (The Kaggle Winner), `pandas` (Data Manipulation)."
                }}
            />

            {/* Success State Trigger */}
            <AnimatePresence>
                {loss < 150 && !showDeepDive && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="fixed bottom-0 left-0 w-full p-6 bg-white dark:bg-gray-900 border-t border-indigo-100 dark:border-indigo-900 shadow-2xl z-40 flex flex-col md:flex-row items-center justify-between gap-6"
                    >
                        <div>
                            <h4 className="text-xl font-bold text-indigo-900 dark:text-indigo-100 mb-1">Optimized!</h4>
                            <p className="text-sm text-indigo-700 dark:text-indigo-300">You minimized the error. But how does this actually work?</p>
                        </div>
                        <button
                            onClick={() => setShowDeepDive(true)}
                            className="whitespace-nowrap flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-transform hover:-translate-y-1"
                        >
                            Deep Dive <ArrowRight size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {loss < 150 && <div className="h-24" />}
        </div>
    );
}
