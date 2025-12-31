"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Eye, Brain } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

// Simulating Feature Detection
const LAYERS = [
    { id: "input", label: "Raw Input", color: "bg-gray-200" },
    { id: "edges", label: "Edges", color: "bg-blue-200" },
    { id: "shapes", label: "Shapes", color: "bg-purple-200" },
    { id: "features", label: "Complex Features", color: "bg-pink-200" },
    { id: "output", label: "Classification", color: "bg-green-200" },
];

export default function Act3_DeepLearning({ onComplete }: { onComplete: () => void }) {
    const [isDeep, setIsDeep] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [showDeepDive, setShowDeepDive] = useState(false);

    const runAnalysis = () => {
        setAnalyzing(true);
        setResult(null);

        // Simulate processing time
        setTimeout(() => {
            setAnalyzing(false);
            setResult(isDeep ? "Correct: It's a Cat! (99%)" : "Unsure: Maybe a Dog? (52%)");
        }, isDeep ? 3000 : 1500);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 3: Why "Deep"?</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    Shallow networks struggle with raw data. Deep networks build a hierarchy of understanding.<br />
                    <strong>Toggle "Deep Mode" to see how layers extract features.</strong>
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 w-full items-start justify-center">

                {/* Controls Side */}
                <div className="w-full md:w-1/3 flex flex-col gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <Layers size={24} className="text-indigo-600" />
                            <h3 className="font-bold">Network Architecture</h3>
                        </div>

                        <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg mb-6">
                            <button
                                onClick={() => setIsDeep(false)}
                                disabled={analyzing}
                                className={clsx(
                                    "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                    !isDeep ? "bg-white dark:bg-gray-600 shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                                )}
                            >
                                Shallow
                            </button>
                            <button
                                onClick={() => setIsDeep(true)}
                                disabled={analyzing}
                                className={clsx(
                                    "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                    isDeep ? "bg-white dark:bg-gray-600 shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                                )}
                            >
                                Deep (3 Hidden)
                            </button>
                        </div>

                        <div className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                            {isDeep
                                ? "Deep networks break the image down: Edges \u2192 Shapes \u2192 Eyes/Ears \u2192 Cat."
                                : "Shallow networks try to map raw pixels directly to the answer. It's too complex."
                            }
                        </div>

                        <button
                            onClick={runAnalysis}
                            disabled={analyzing}
                            className={clsx(
                                "w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all",
                                analyzing ? "bg-gray-100 text-gray-400" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
                            )}
                        >
                            <Eye size={18} /> {analyzing ? "Analyzing..." : "Classify Image"}
                        </button>
                    </div>

                    {result && isDeep && !showDeepDive && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            onClick={() => setShowDeepDive(true)}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all"
                        >
                            Deep Dive into Layers <Brain size={16} />
                        </motion.button>
                    )}

                </div>

                {/* Visualization Side */}
                <div className="w-full md:w-2/3 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-800 p-8 flex flex-col items-center justify-center min-h-[400px]">

                    {/* Input Image */}
                    <div className="mb-8 relative">
                        <div className="w-24 h-24 bg-white rounded-lg shadow-sm border p-2 flex items-center justify-center">
                            <span className="text-4xl">🐱</span>
                        </div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-gray-400 uppercase">Input</div>

                        {/* Signal Line */}
                        <motion.div
                            className="absolute top-1/2 left-full w-8 h-[2px] bg-gray-300 origin-left"
                            animate={{ scaleX: analyzing ? [0, 1] : 0, opacity: analyzing ? 1 : 0.2 }}
                        />
                    </div>

                    {/* Layers Animation */}
                    <div className="flex items-center gap-4">

                        {/* Shallow: Direct Connection */}
                        {!isDeep && (
                            <motion.div
                                className="w-32 h-[2px] bg-red-400"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: analyzing ? 1 : 0 }}
                                transition={{ duration: 1.5 }}
                            />
                        )}

                        {/* Deep: Hierarchy */}
                        {isDeep && (
                            <div className="flex items-center gap-4">
                                {/* Layer 1: Edges */}
                                <LayerBox title="Layer 1" subtitle="Edges" active={analyzing} delay={0} icon="📏" />
                                <Arrow />
                                {/* Layer 2: Shapes */}
                                <LayerBox title="Layer 2" subtitle="Shapes" active={analyzing} delay={1} icon="⭕" />
                                <Arrow />
                                {/* Layer 3: Features */}
                                <LayerBox title="Layer 3" subtitle="Features" active={analyzing} delay={2} icon="👀" />
                            </div>
                        )}

                    </div>

                    {/* Output */}
                    <motion.div
                        className={clsx(
                            "mt-8 px-6 py-4 rounded-xl border-2 transition-all",
                            !result
                                ? "border-dashed border-gray-300 bg-transparent text-gray-400"
                                : result.includes("Correct")
                                    ? "border-green-500 bg-green-50 text-green-800"
                                    : "border-yellow-500 bg-yellow-50 text-yellow-800"
                        )}
                        animate={result ? { scale: [0.9, 1.05, 1], opacity: 1 } : { opacity: 0.5 }}
                    >
                        {result || "Waiting for classification..."}
                    </motion.div>

                </div>
            </div>
            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 3: Deep Learning & Feature Extraction"
                codeSnippet={{
                    language: "python",
                    label: "Convolutional Neural Network (CNN)",
                    code: `import torch.nn as nn

class ConvNet(nn.Module):
    def __init__(self):
        super().__init__()
        # 1. Feature Extractor (The Eye)
        # Scans image for edges, curves, and shapes
        self.features = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=3), # Scan with 64 filters
            nn.ReLU(),
            nn.MaxPool2d(2), # Shrink image (Zoom out)
            nn.Conv2d(64, 128, kernel_size=3), # Scan for complex shapes
            nn.ReLU(),
        )
        
        # 2. Classifier (The Brain)
        # Decides "Cat" or "Dog" based on features
        self.classifier = nn.Linear(128 * 6 * 6, 2)

    def forward(self, x):
        features = self.features(x)
        return self.classifier(features.flatten(1))`
                }}
                realWorld={{
                    label: "The End of Manual Tuning",
                    description: "Before Deep Learning, humans had to manually define features (e.g., 'look for round edges to find ears'). Deep Learning killed this. The model learns the FEATURES itself. This is why it conquered Vision (ImageNet) and Audio.",
                    examples: ["Tesla Autopilot (Vision)", "Cancer Detection (Radiology)", "FaceID"]
                }}
                analogy={{
                    label: "The Corporate Hierarchy",
                    description: "Think of layers as corporate ranks. Junior analysts (Layer 1) find raw facts (edges). Middle managers (Layer 2) combine facts into patterns (shapes). Executives (Layer 3) make decisions based on high-level patterns (objects). Deeper = More Abstraction."
                }}
                technical={{
                    label: "The AlexNet Moment (2012)",
                    description: "The big bang of modern AI. Geoffrey Hinton's team used a GPU to train a deep CNN and destroyed the competition in ImageNet. It proved that 'Scale' (More Depth + More Data) was the path forward."
                }}
                research={{
                    label: "Architecture Zoo",
                    description: "Different tasks need different shapes. CNNs (Convolutional) scan images like a grid. RNNs (Recurrent) remember time sequences. Transformers (Attention) connect everything to everything. It's all about how you wire the neurons."
                }}
                landscape={{
                    label: "Hardware Lottery",
                    description: "Deep Learning is starved for Compute. The rise of NVIDIA is entirely because Matrix Multiplication (what GPUs do for graphics) happens to be exactly what Deep Learning needs. We are now building custom silicon (TPUs/LPUs) just for this path."
                }}
                techStack={{
                    label: "The Ecosystem",
                    description: "Hugging Face (The GitHub of Weights), PyTorch Lightning (Scaling), Weights & Biases (Experiment Tracking). The tooling is now about MLOps—managing the factory, not just the code."
                }}
            />
        </div >
    );
}

function LayerBox({ title, subtitle, active, delay, icon }: any) {
    return (
        <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0.3, y: 0 }}
            animate={{
                opacity: active ? [0.3, 1, 0.3] : 0.3,
                y: active ? [0, -5, 0] : 0,
                scale: active ? [1, 1.1, 1] : 1
            }}
            transition={{ delay: delay * 0.8, duration: 1 }}
        >
            <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-indigo-100 dark:border-indigo-900 flex items-center justify-center text-xl">
                {icon}
            </div>
            <div className="text-center">
                <div className="text-[10px] font-bold text-gray-400 uppercase">{title}</div>
                <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">{subtitle}</div>
            </div>
        </motion.div>
    )
}

function Arrow() {
    return <div className="text-gray-300">→</div>
}
