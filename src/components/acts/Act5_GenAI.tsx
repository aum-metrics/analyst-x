"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCcw, Brain } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

const SENTENCE_STARTER = "The astronaut drifted through space and saw a";

const PREDICTIONS = [
    { token: "planet", prob: 0.75, type: "likely" },
    { token: "star", prob: 0.15, type: "possible" },
    { token: "banana", prob: 0.01, type: "hallucination" },
    { token: "void", prob: 0.05, type: "possible" },
    { token: "unicorn", prob: 0.001, type: "hallucination" },
];

export default function Act5_GenAI({ onComplete }: { onComplete: () => void }) {
    const [temperature, setTemperature] = useState(0.1);
    const [generatedTokens, setGeneratedTokens] = useState<string[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [showDeepDive, setShowDeepDive] = useState(false);

    const generateToken = () => {
        setIsGenerating(true);

        setTimeout(() => {
            // Temperature Logic Simulation
            // Low temp (< 0.5) -> Bias towards highest prob
            // High temp (> 0.8) -> Higher chance of picking chaos

            let chosen;
            const r = Math.random();

            if (temperature < 0.3) {
                // Greedy
                chosen = PREDICTIONS[0];
            } else if (temperature < 0.7) {
                // Weighted random (Simplified)
                chosen = r > 0.3 ? PREDICTIONS[0] : PREDICTIONS[1];
            } else {
                // Chaos mode
                const chaosOptions = [...PREDICTIONS].reverse(); // Prioritize weird stuff for demo
                chosen = chaosOptions[Math.floor(Math.random() * 3)]; // Pick from weirdest 3
            }

            setGeneratedTokens(prev => [...prev, chosen.token]);
            setIsGenerating(false);
        }, 600);
    };

    const reset = () => {
        setGeneratedTokens([]);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 5: It&apos;s Just Prediction</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    Generative AI doesn&apos;t &quot;know&quot; anything. It predicts the next word based on probability.<br />
                    <strong>Increase &quot;Temperature&quot; to make it creative (and crazy).</strong>
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 w-full items-start justify-center">

                {/* The Generator Visual */}
                <div className="w-full md:w-2/3 flex flex-col gap-6">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm min-h-[200px] flex flex-wrap content-start gap-2 text-xl font-serif">
                        <span className="text-gray-400 select-none">{SENTENCE_STARTER}</span>
                        <AnimatePresence mode="popLayout">
                            {generatedTokens.map((token, i) => (
                                <motion.span
                                    key={i}
                                    layout
                                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={clsx(
                                        "font-semibold px-1 rounded",
                                        ["banana", "unicorn"].includes(token) ? "bg-yellow-100 text-yellow-700 decoration-wavy underline decoration-yellow-400" : "text-indigo-600"
                                    )}
                                >
                                    {token}
                                </motion.span>
                            ))}
                        </AnimatePresence>
                        {isGenerating && (
                            <motion.span
                                animate={{ opacity: [0, 1, 0] }}
                                className="w-2 h-6 bg-indigo-500 block ml-1"
                            />
                        )}
                    </div>

                    {/* Probability Distribution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PREDICTIONS.map((p) => {
                            // Visualize how probability shifts with temp (visual trick only)
                            // High temp flattens distribution visually
                            // Use deterministic value instead of Math.random() to avoid hydration mismatch/impure render
                            const adjustedWidth = temperature > 0.8 ? 20 + (p.token.length * 7 % 40) : p.prob * 100;

                            return (
                                <div key={p.token} className="flex flex-col gap-1">
                                    <div className="flex justify-between text-xs font-mono text-gray-500">
                                        <span>&quot;{p.token}&quot;</span>
                                        <span>{(p.prob * 100).toFixed(1)}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            className={clsx("h-full", p.type === 'hallucination' ? "bg-yellow-400" : "bg-indigo-500")}
                                            animate={{ width: `${adjustedWidth}%`, opacity: temperature > 0.8 && p.type === 'likely' ? 0.5 : 1 }}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Controls */}
                <div className="w-full md:w-1/3 flex flex-col gap-6">

                    <div className="bg-gray-50 dark:bg-black/20 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Temperature</label>
                            <span className="text-xs font-mono bg-white dark:bg-gray-700 px-2 py-1 rounded border">
                                {temperature.toFixed(1)}
                            </span>
                        </div>

                        <input
                            type="range"
                            min="0" max="1.5" step="0.1"
                            value={temperature}
                            onChange={(e) => {
                                setTemperature(parseFloat(e.target.value));
                                reset();
                            }}
                            className="w-full accent-indigo-600"
                        />

                        <p className="text-xs text-gray-500 mt-2 min-h-[40px]">
                            {temperature < 0.3 ? "Focused. Boring. Repetitive." :
                                temperature < 0.9 ? "Balanced. Creative." : "Chaotic. Hallucinations likely."}
                        </p>
                    </div>

                    <button
                        onClick={generateToken}
                        disabled={isGenerating || generatedTokens.length > 5}
                        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50 disabled:active:scale-100"
                    >
                        <Sparkles size={20} />
                        {generatedTokens.length > 5 ? "Sentence Full" : "Predict Next Token"}
                    </button>

                    {generatedTokens.length > 0 && (
                        <button onClick={reset} className="text-xs text-gray-400 flex items-center justify-center gap-1 hover:text-gray-600">
                            <RefreshCcw size={12} /> Reset Sentence
                        </button>
                    )}

                    {generatedTokens.length > 2 && !showDeepDive && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowDeepDive(true)}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg text-sm font-bold rounded-lg flex items-center justify-center gap-2 mt-4"
                        >
                            Deep Dive into GenAI <Brain size={16} />
                        </motion.button>
                    )}

                </div>

            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 5: Generative AI & Transformers"
                codeSnippet={{
                    language: "python",
                    label: "Self-Attention Mechanism",
                    code: `
# The Core of the Transformer
# How words "talk" to each other.

def scaled_dot_product_attention(query, key, value):
    # 1. Similarity: How much does Word A relate to Word B?
    # metric = Dot Product (Vector Math)
    scores = torch.matmul(query, key.transpose(-2, -1))
    
    # 2. Normalize and apply Softmax (Probability)
    # Allows model to focus on specific words.
    attention_weights = torch.softmax(scores / math.sqrt(d_k), dim=-1)
    
    # 3. Aggregate: Combine meanings based on attention
    # "Bank" + "River" = River Bank
    # "Bank" + "Money" = Financial Bank
    output = torch.matmul(attention_weights, value)
    
    return output`
                }}
                realWorld={{
                    label: "The Prediction Engine",
                    description: "LLMs don't 'know' anything. They are just incredibly good at guessing the next word. But when you train on the entire internet, 'guessing the next word' requires understanding logic, coding, humor, and reasoning.",
                    examples: ["ChatGPT / Claude / Gemini", "GitHub Copilot (Code)", "Midjourney (Pixels)"]
                }}
                analogy={{
                    label: "The Super-Autocomplete",
                    description: "Imagine your phone's autocomplete, but instead of looking at the last 3 words, it looks at the entire book you're writing, understands the plot, the characters, and the tone, and suggests the next paragraph perfectly."
                }}
                technical={{
                    label: "Attention Is All You Need (2017)",
                    description: "The Google paper that changed history. Before Transformers, AI read left-to-right (RNNs) and forgot the beginning of long sentences. 'Self-Attention' lets the model look at the ENTIRE text at once, understanding that 'Bank' refers to 'Money' not 'River' based on context words miles away."
                }}
                research={{
                    label: "The Scaling Laws",
                    description: "We discovered a physics-like law: Performance scales predictably with Compute and Data. This triggered the current arms race. If you 10x the GPU cluster and 10x the data, you reliably get a smarter model. We haven't hit the ceiling yet."
                }}
                landscape={{
                    label: "Foundation Models",
                    description: "Training these costs $100M+. Only a few 'Model Foundries' (OpenAI, Google, Anthropic, Meta) can build them. Everyone else acts as the 'Application Layer', building tools on top of these frozen giants via API."
                }}
                techStack={{
                    label: "The Stack",
                    description: "Context Window (RAM), Tokens (Currency), and Temperature (Creativity). The prompt is the new code. The architecture is almost exclusively the Transformer Decoder."
                }}
            />
        </div>
    );
}
