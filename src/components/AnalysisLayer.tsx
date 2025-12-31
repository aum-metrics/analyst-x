import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import clsx from 'clsx';

interface AnalysisLayerProps {
    mode: 'intro' | 'summary';
}

export default function AnalysisLayer({ mode }: AnalysisLayerProps) {
    const isSummary = mode === 'summary';

    return (
        <div className="w-full max-w-5xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
                    {isSummary ? 'The Big Picture' : 'The Landscape Ahead'}
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                    {isSummary ? 'How It All Co-Exists' : 'Navigating the AI Ecosystem'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    {isSummary
                        ? "No single model rules them all. The future is a 'Mesh' of specialized systems working together. Here is the current state of play."
                        : "You are entering a complex world. Different models excel at different tasks. Understanding 'Trade-offs' is the key to mastering GenAI."}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* OpenAI (GPT-4) */}
                <ModelCard
                    name="OpenAI (GPT-4o)"
                    role="The Generalist"
                    color="bg-green-500"
                    strengths={["Reasoning", "Multimodality", "Speed"]}
                    weaknesses={["Price", "Strict Safety"]}
                    bestFor="Complex instruction following & Daily tasks"
                    maturity={95}
                />

                {/* Anthropic (Claude 3.5) */}
                <ModelCard
                    name="Anthropic (Claude 3.5)"
                    role="The Coder & Writer"
                    color="bg-orange-500"
                    strengths={["Coding", "Nuance/Tone", "Large Context"]}
                    weaknesses={["Multimodal Speed", "Tool Ecosystem"]}
                    bestFor="Software Dev, Creative Writing, Long Docs"
                    maturity={92}
                />

                {/* Google (Gemini 1.5) */}
                <ModelCard
                    name="Google (Gemini 1.5)"
                    role="The Researcher"
                    color="bg-blue-500"
                    strengths={["Massive Context (1M+)", "Video Analysis", "Google Integration"]}
                    weaknesses={["Reasoning Consistency", "Fine-tuning"]}
                    bestFor="Analyzing full books, codebases, or videos"
                    maturity={88}
                />
            </div>

            {isSummary && (
                <div className="mt-16 pt-12 border-t border-gray-100 dark:border-gray-800">
                    <h4 className="text-xl font-bold mb-8 text-center">The Maturity Stack</h4>
                    <div className="space-y-6">
                        <MaturityBar label="Foundation Models (LLMs)" level={90} color="bg-indigo-500" description="Mature. Reliable for most text tasks." />
                        <MaturityBar label="RAG (Retrieval)" level={75} color="bg-teal-500" description="Solid, but struggles with complex reasoning over retrieved data." />
                        <MaturityBar label="Agents & Tools" level={40} color="bg-pink-500" description="Experimental. Often get stuck in loops or fail unpredictably." />
                        <MaturityBar label="Autonomous Swarms" level={15} color="bg-purple-500" description="Research Frontier. Very unstable but promising." />
                    </div>
                </div>
            )}
        </div>
    );
}

interface ModelCardProps {
    name: string;
    role: string;
    color: string;
    strengths: string[];
    weaknesses: string[];
    bestFor: string;
    maturity: number;
}

function ModelCard({ name, role, color, strengths, weaknesses, bestFor }: ModelCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow"
        >
            <div className="flex items-center gap-3 mb-4">
                <div className={clsx("w-3 h-3 rounded-full", color)} />
                <h4 className="font-bold text-lg">{name}</h4>
            </div>
            <div className="text-xs font-bold uppercase text-gray-400 mb-4 tracking-wider">{role}</div>

            <div className="space-y-4 mb-8 flex-grow">
                <div>
                    <div className="text-xs font-semibold text-green-600 mb-1 flex items-center gap-1"><Check size={12} /> Strengths</div>
                    <div className="flex flex-wrap gap-2">
                        {strengths.map((s: string) => (
                            <span key={s} className="px-2 py-1 bg-white dark:bg-black/20 rounded text-xs text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">{s}</span>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="text-xs font-semibold text-red-500 mb-1 flex items-center gap-1"><X size={12} /> Limitations</div>
                    <div className="flex flex-wrap gap-2">
                        {weaknesses.map((w: string) => (
                            <span key={w} className="px-2 py-1 bg-white dark:bg-black/20 rounded text-xs text-gray-500 border border-gray-200 dark:border-gray-700">{w}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mt-auto">
                <div className="text-xs font-bold text-gray-400 uppercase mb-1">Best For</div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-snug">{bestFor}</p>
            </div>
        </motion.div>
    );
}

interface MaturityBarProps {
    label: string;
    level: number;
    color: string;
    description: string;
}

function MaturityBar({ label, level, color, description }: MaturityBarProps) {
    return (
        <div>
            <div className="flex justify-between items-end mb-2">
                <span className="font-bold text-sm">{label}</span>
                <span className="text-xs text-gray-500">{level}% Maturity</span>
            </div>
            <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={clsx("h-full rounded-full", color)}
                />
            </div>
            <p className="text-xs text-gray-500 mt-1 italic">{description}</p>
        </div>
    );
}
