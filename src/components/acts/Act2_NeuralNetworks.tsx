"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BrainCircuit, RefreshCw, Zap } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

// Simple Neural Network: 2 Input -> 1 Hidden -> 1 Output
// Goal: Learn to output 1.0 when Input is [1, 1] (Simulated AND gate behavior)

export default function Act2_NeuralNetworks({ onComplete }: { onComplete: () => void }) {
    // Weights (random start)
    // Weights (Initialized to avoid 'Dying ReLU')
    const [w1, setW1] = useState(0.5); // Input 1 -> Hidden
    const [w2, setW2] = useState(0.5); // Input 2 -> Hidden
    const [w3, setW3] = useState(0.5); // Hidden -> Output
    const [history, setHistory] = useState<number[]>([]);
    const [showDeepDive, setShowDeepDive] = useState(false);
    // Inputs (Static for this simple demo)
    const INPUTS = [1, 1];
    const TARGET = 1.0;

    // Forward Pass Calculation
    const hiddenSum = INPUTS[0] * w1 + INPUTS[1] * w2;
    const hiddenAct = Math.max(0, hiddenSum); // ReLU
    const outputSum = hiddenAct * w3;
    const output = Number(Math.tanh(outputSum).toFixed(2)); // Tanh for clearer range

    const error = Number((TARGET - output).toFixed(2));

    const [isAnimating, setIsAnimating] = useState(false);
    const [steps, setSteps] = useState(0);

    const backpropagate = () => {
        setIsAnimating(true);
        setSteps(prev => prev + 1);

        // Simulate training loop visual
        setTimeout(() => {
            setW3(prev => prev + error * 0.1); // Update Output weight
        }, 500);

        setTimeout(() => {
            // Update Hidden weights (simplified deriv)
            if (hiddenSum > 0) {
                setW1(prev => prev + error * w3 * 0.1);
                setW2(prev => prev + error * w3 * 0.1);
            }
            setIsAnimating(false);
        }, 1000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-4">
                <h2 className="text-3xl font-bold">Act 2: Neural Networks</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    One formula isn't enough. We stack them into "neurons". <br />
                    <strong>Send the error backwards to update the connections.</strong>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-center">

                {/* Network Visualization */}
                <div className="md:col-span-2 aspect-video bg-white dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-800 relative flex items-center justify-around p-8">

                    {/* Layer 1: Inputs */}
                    <div className="flex flex-col gap-12">
                        {[0, 1].map(i => (
                            <div key={i} className="relative group">
                                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold border-2 border-gray-300 dark:border-gray-600 z-10 relative">
                                    {INPUTS[i]}
                                </div>
                                <div className="absolute top-1/2 left-12 w-[120px] h-[2px] bg-gray-300 origin-left"
                                    style={{
                                        transform: i === 0 ? "rotate(20deg)" : "rotate(-20deg)",
                                        opacity: Math.abs(i === 0 ? w1 : w2) + 0.2
                                    }}
                                />
                                {/* Weight Label */}
                                <div className="absolute left-20 -top-4 text-xs font-mono text-gray-400 bg-white dark:bg-black px-1">
                                    {(i === 0 ? w1 : w2).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Layer 2: Hidden */}
                    <div className="relative">
                        <div className={clsx(
                            "w-16 h-16 rounded-full flex items-center justify-center font-bold border-4 z-10 relative transition-colors duration-300",
                            hiddenAct > 0 ? "bg-indigo-100 border-indigo-500 text-indigo-700" : "bg-gray-200 border-gray-400 text-gray-500"
                        )}>
                            ReLU
                        </div>

                        {/* Connection to Output */}
                        <div className="absolute top-1/2 left-16 w-[120px] h-[2px] bg-gray-300 origin-left"
                            style={{
                                opacity: Math.abs(w3) + 0.2
                            }}
                        />
                        <div className="absolute left-20 -top-6 text-xs font-mono text-gray-400 bg-white dark:bg-black px-1">
                            w: {w3.toFixed(2)}
                        </div>
                    </div>

                    {/* Layer 3: Output */}
                    <div className="flex flex-col gap-2 items-center">
                        <div className={clsx(
                            "w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-500",
                            Math.abs(TARGET - output) < 0.1 ? "bg-green-100 border-green-500 text-green-800" : "bg-white border-gray-300 dark:bg-black/40"
                        )}>
                            <span className="text-xs text-gray-400 uppercase">Output</span>
                            <span className="text-xl font-bold">{output.toFixed(2)}</span>
                        </div>
                        <div className="text-xs text-gray-400">Target: {TARGET}</div>
                    </div>

                    {/* Backprop Animation (The Pulse) */}
                    <AnimatePresence>
                        {isAnimating && (
                            <>
                                <motion.div
                                    className="absolute right-32 top-1/2 w-4 h-4 bg-red-500 rounded-full blur-md"
                                    initial={{ x: 0, opacity: 1 }}
                                    animate={{ x: -150, opacity: 0 }}
                                    transition={{ duration: 0.8 }}
                                />
                                <motion.div
                                    className="absolute left-1/3 top-1/3 w-4 h-4 bg-red-500 rounded-full blur-md"
                                    initial={{ x: 0, opacity: 0 }}
                                    animate={{ x: -100, opacity: [0, 1, 0] }}
                                    transition={{ delay: 0.4, duration: 0.8 }}
                                />
                            </>
                        )}
                    </AnimatePresence>

                </div>

                {/* Controls */}
                <div className="flex flex-col justify-center gap-6">
                    {/* Error Display */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={steps} // Animate on update
                            className="bg-red-50 dark:bg-red-900/10 p-4 rounded-lg border border-red-100 dark:border-red-900/30"
                        >
                            <div className="flex justify-between items-center mb-1">
                                <div className="text-xs font-bold text-red-600 uppercase">Error</div>
                                <div className="text-xs font-mono text-red-400">{TARGET} - {output}</div>
                            </div>
                            <div className="text-2xl font-mono text-red-600">{error.toFixed(2)}</div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Dynamic Feedback Text */}
                    <div className="h-16 flex items-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                            {steps === 0 && "This network is untrained with random weights. Click below to start explaining the error to the neurons."}
                            {steps === 1 && "Error decreased! But neural networks learn slowly. It takes multiple 'Epochs' (repetitions) to nudge the weights correctly."}
                            {steps > 1 && Math.abs(error) >= 0.1 && "Keep going! With each click (Epoch), the error is sent backwards to fine-tune the connections."}
                            {Math.abs(error) < 0.1 && "Perfect! The error is effectively zero. The network has 'learned' the target pattern."}
                        </p>
                    </div>

                    <button
                        onClick={backpropagate}
                        disabled={isAnimating || Math.abs(error) < 0.1}
                        className={clsx(
                            "w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-md active:scale-95",
                            Math.abs(error) < 0.1
                                ? "bg-green-100 text-green-700 cursor-default"
                                : "bg-gray-900 text-white hover:bg-black dark:bg-white dark:text-black"
                        )}
                    >
                        {Math.abs(error) < 0.1 ? (
                            <>
                                <Zap size={18} className="fill-current" /> Network Converged!
                            </>
                        ) : (
                            <>
                                <Zap size={18} className={isAnimating ? "animate-pulse" : ""} />
                                {isAnimating ? "Calculating Gradients..." : `Run Epoch ${steps + 1}`}
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 2: The Neural Network (Perceptron)"
                codeSnippet={{
                    language: "python",
                    label: "PyTorch Neural Net",
                    code: `import torch.nn as nn

class SimpleNet(nn.Module):
    def __init__(self):
        super().__init__()
        # Input Layer: 2 neurons (e.g., [Hours, Sleep])
        # Hidden Layer: 3 neurons (Internal patterns)
        self.hidden = nn.Linear(2, 3)
        self.relu = nn.ReLU() # Activation ("Firing")
        # Output Layer: 1 neuron (Pass/Fail)
        self.output = nn.Linear(3, 1)

    def forward(self, x):
        # Pass info through layers
        x = self.hidden(x)
        x = self.relu(x) # Non-linearity is magic
        return self.output(x)`
                }}
                realWorld={{
                    label: "The Universal Approximator",
                    description: "Mathematically, a sufficiently large neural network can approximate ANY function in the universe. We use them for everything from deciding if a transaction is fraud (Amex) to predicting if a biopsy image contains cancer.",
                    examples: ["Fraud Detection (Amex)", "Biometric FaceID", "Loan Underwriting"]
                }}
                analogy={{
                    label: "The Soundboard Mixing Desk",
                    description: "Think of a neural network like a mixing desk in a studio. Each 'Weight' is a volume knob. 'Backpropagation' is listening to the bad track (Error), and rewinding to slightly turn down ONLY the knobs that caused the noise."
                }}
                technical={{
                    label: "Backpropagation (1986)",
                    description: "The 'Magic' is just Calculus (Chain Rule). We measure the error at the end and mathematically calculate which specific connection was responsible. We couldn't train deep networks until Hinton popularized this in 1986."
                }}
                research={{
                    label: "The Perceptron & The AI Winter",
                    description: "Rosenblatt invented the Perceptron in 1958. But Minsky & Papert proved in 1969 it couldn't solve simple XOR problems. This killed funding for 20 years (The AI Winter) until we figured out we just needed 'Hidden Layers'."
                }}
                landscape={{
                    label: "Why Now?",
                    description: "We had the math in the 80s. What we lacked was DATA (Internet) and COMPUTE (Gaming GPUs). When AlexNet (2012) combined all three, the Deep Learning explosion began."
                }}
                techStack={{
                    label: "The Frameworks",
                    description: "PyTorch (Facebook) and TensorFlow (Google/Keras) are the giants. They handle the complex calculus automatically (Autograd), letting engineers focus on architecture."
                }}
            />

            {/* Success State Trigger */}
            <AnimatePresence>
                {steps > 0 && Math.abs(error) < 0.1 && !showDeepDive && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="fixed bottom-0 left-0 w-full p-6 bg-white dark:bg-gray-900 border-t border-indigo-100 dark:border-indigo-900 shadow-2xl z-40 flex flex-col md:flex-row items-center justify-between gap-6"
                    >
                        <div>
                            <h4 className="text-xl font-bold text-indigo-900 dark:text-indigo-100 mb-1">Network Converged!</h4>
                            <p className="text-sm text-indigo-700 dark:text-indigo-300">The error is near zero. The weights are tuned.</p>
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

            {Math.abs(error) < 0.1 && <div className="h-24" />}
        </div>
    );
}
