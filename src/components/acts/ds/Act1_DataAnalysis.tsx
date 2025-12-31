"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Filter, Trash2, CheckCircle, AlertTriangle } from "lucide-react";
import clsx from "clsx";

const INITIAL_DATA = [
    { id: 1, name: "Alice", age: 28, salary: 50000, status: "clean" },
    { id: 2, name: "Bob", age: null, salary: 60000, status: "error" },
    { id: 3, name: "Charlie", age: 35, salary: -100, status: "error" },
    { id: 4, name: "David", age: 42, salary: 75000, status: "clean" },
    { id: 5, name: "Eve", age: 200, salary: 80000, status: "error" },
];

export default function Act1_DataAnalysis({ onComplete }: { onComplete: () => void }) {
    const [data, setData] = useState(INITIAL_DATA);
    const [fixedCount, setFixedCount] = useState(0);

    const fixData = (id: number) => {
        setData(prev => prev.map(item => {
            if (item.id !== id) return item;

            // Logic to "fix" the data
            let fixes = {};
            if (item.age === null) fixes = { age: 30 }; // Impute
            if (item.salary < 0) fixes = { salary: Math.abs(item.salary) }; // Fix sign
            if (item.age !== null && item.age > 120) fixes = { age: 25 }; // Outlier fix

            return { ...item, ...fixes, status: "fixed" };
        }));
        setFixedCount(prev => prev + 1);
    };

    const isComplete = fixedCount >= 3;

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12">

            <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
                    <Database className="text-emerald-500" />
                    Act 1: The Raw Reality
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Data is never clean. Before any ML model touches it, you must scrub it.
                    <br />
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Task: Identify and fix the anomalies in the dataset below.
                    </span>
                </p>
            </div>

            {/* Interactive Data Table */}
            <div className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="grid grid-cols-4 bg-gray-50 dark:bg-gray-900/50 p-4 font-bold text-gray-500 border-b border-gray-200 dark:border-gray-700">
                    <div>Name</div>
                    <div>Age</div>
                    <div>Salary</div>
                    <div>Action</div>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                    <AnimatePresence>
                        {data.map((row) => (
                            <motion.div
                                key={row.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    backgroundColor: row.status === "fixed" ? "rgba(16, 185, 129, 0.1)" : "transparent"
                                }}
                                className="grid grid-cols-4 p-4 items-center"
                            >
                                <div className="font-medium">{row.name}</div>
                                <div className={clsx(
                                    (row.age === null || row.age > 120) && row.status !== 'fixed' ? "text-red-500 font-bold" : ""
                                )}>
                                    {row.age === null ? "NULL" : row.age}
                                </div>
                                <div className={clsx(
                                    row.salary < 0 && row.status !== 'fixed' ? "text-red-500 font-bold" : ""
                                )}>
                                    ${row.salary.toLocaleString()}
                                </div>
                                <div>
                                    {row.status === "error" ? (
                                        <button
                                            onClick={() => fixData(row.id)}
                                            className="px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded-md text-sm font-bold flex items-center gap-1 transition-colors"
                                        >
                                            <Filter size={14} /> Clean
                                        </button>
                                    ) : row.status === "fixed" ? (
                                        <span className="text-emerald-600 flex items-center gap-1 text-sm font-bold">
                                            <CheckCircle size={14} /> Fixed
                                        </span>
                                    ) : (
                                        <span className="text-gray-400 text-sm">OK</span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Lesson Content */}
            <div className="grid md:grid-cols-3 gap-6 w-full">
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold flex items-center gap-2 mb-2 text-red-600 dark:text-red-400">
                        <AlertTriangle size={18} /> NaN / Nulls
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Missing data destroys matrix math. Strategies:
                        <ul className="list-disc list-inside mt-2 space-y-1">
                            <li>Drop the row (easiest)</li>
                            <li>Impute Mean/Median (risky)</li>
                            <li>Predict misssing values (advanced)</li>
                        </ul>
                    </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold flex items-center gap-2 mb-2 text-orange-600 dark:text-orange-400">
                        <Trash2 size={18} /> Outliers
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        &quot;Eve is 200 years old.&quot; This will skew your average age massively.
                        Visualizing distributions (Histograms) is the best way to catch these.
                    </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold flex items-center gap-2 mb-2 text-blue-600 dark:text-blue-400">
                        <Filter size={18} /> Normalization
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Salaries are $50k, Ages are 30. Models will think Salary is more important because the number is bigger.
                        We must scale everything to 0-1 range.
                    </p>
                </div>
            </div>

            {/* Completion */}
            {isComplete && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-xl border border-emerald-100 dark:border-emerald-800/50 text-center"
                >
                    <p className="text-emerald-800 dark:text-emerald-200 font-bold mb-4">
                        Dataset Cleaned! ready for analysis.
                    </p>
                    <button
                        onClick={onComplete}
                        className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-transform hover:scale-105 shadow-lg shadow-emerald-200 dark:shadow-none"
                    >
                        Proceed to Statistics
                    </button>
                </motion.div>
            )}
        </div>
    );
}
