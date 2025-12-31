import Act0_Orientation from "@/components/acts/Act0_Orientation";
import Act1_MachineLearning from "@/components/acts/Act1_MachineLearning";
import Act2_NeuralNetworks from "@/components/acts/Act2_NeuralNetworks";
import Act3_DeepLearning from "@/components/acts/Act3_DeepLearning";
import Act4_ReinforcementLearning from "@/components/acts/Act4_ReinforcementLearning";
import Act5_GenAI from "@/components/acts/Act5_GenAI";
import Act6_Multimodality from "@/components/acts/Act6_Multimodality";
import Act7_Agents from "@/components/acts/Act7_Agents";
import Act8_Safety from "@/components/acts/Act8_Safety";
import { Act, Phase } from "@/types/course";
import { BrainCircuit, Cpu, FileText, Layout, Network, ShieldAlert } from "lucide-react";
import React from "react";

export const GenAIPhases: Phase[] = [
    {
        title: "Phase I: The Foundations of Learning",
        subtitle: "From Logic to Statistics (Acts 0-2)",
        description: "Why we stopped writing rules and started optimizing functions.",
        color: "bg-blue-50 dark:bg-blue-900/20",
        borderColor: "border-blue-200 dark:border-blue-800",
        icon: <BrainCircuit size={24} className="text-blue-600 dark:text-blue-400" />,
        acts: [
            {
                id: 0,
                title: "Act 0: The Environment",
                component: (props: { onComplete: () => void }) => <Act0_Orientation onComplete={props.onComplete} />,
                time: "2 Hours",
                question: "Why can't we just write down the rules of the world?",
                topics: ["Symbolic AI & Expert Systems", "The Brittleness Problem", "Software 2.0 Thesis"],
                lab: "Breaking the Spam Filter (Adversarial Regex)",
                math: "Combinatorial Explosion",
                icon: <FileText size={20} />
            },
            {
                id: 1,
                title: "Act 1: Machine Learning",
                component: (props: { onComplete: () => void }) => <Act1_MachineLearning onComplete={props.onComplete} />,
                time: "2 Hours",
                question: "How does a machine 'know' anything?",
                topics: ["High-Dimensional Vector Spaces", "Loss Landscapes & Convexity", "The Manifold Hypothesis"],
                lab: "Skiing the Loss Mountain (Manual Gradient Descent)",
                math: "Partial Derivatives & Gradients",
                icon: <Layout size={20} />
            },
            {
                id: 2,
                title: "Act 2: Neural Networks",
                component: (props: { onComplete: () => void }) => <Act2_NeuralNetworks onComplete={props.onComplete} />,
                time: "2.5 Hours",
                question: "How do simple neurons combine to create complex behaviors?",
                topics: ["Perceptrons & XOR", "Universal Approximation", "Vanishing Gradients"],
                lab: "Building MicroGrad (Backprop from Scratch)",
                math: "Matrix Multiplication & Chain Rule",
                icon: <Network size={20} />
            }
        ]
    },
    {
        title: "Phase II: The Architectures of Perception",
        subtitle: "Encoding Space, Time, and Semantics (Acts 3-5)",
        description: "How we architect networks to see, plan, and speak.",
        color: "bg-purple-50 dark:bg-purple-900/20",
        borderColor: "border-purple-200 dark:border-purple-800",
        icon: <Cpu size={24} className="text-purple-600 dark:text-purple-400" />,
        acts: [
            {
                id: 3,
                title: "Act 3: Deep Learning",
                component: (props: { onComplete: () => void }) => <Act3_DeepLearning onComplete={props.onComplete} />,
                time: "2.5 Hours",
                question: "How do we encode 'Space' and 'Invariance'?",
                topics: ["Convolutional Neural Networks", "Inductive Biases & Equivariance", "Adversarial Robustness"],
                lab: "Fooling the Classifier (Adversarial Noise)",
                math: "Convolution & Pooling Mechanics",
                icon: <Layout size={20} />
            },
            {
                id: 4,
                title: "Act 4: Reinforcement Learning",
                component: (props: { onComplete: () => void }) => <Act4_ReinforcementLearning onComplete={props.onComplete} />,
                time: "2.5 Hours",
                question: "How do we learn from consequences?",
                topics: ["Agent-Environment Loop", "Exploration vs Exploitation", "Credit Assignment Problem"],
                lab: "Training a Lunar Lander (PPO)",
                math: "Bellman Equation",
                icon: <BrainCircuit size={20} />
            },
            {
                id: 5,
                title: "Act 5: Generative AI",
                component: (props: { onComplete: () => void }) => <Act5_GenAI onComplete={props.onComplete} />,
                time: "3 Hours",
                question: "How do we model the probability of the next token?",
                topics: ["Self-Attention Mechanism", "Scaling Laws (Chinchilla)", "Emergence & Grokking"],
                lab: "Build a NanoGPT (Character Transformer)",
                math: "Softmax & Dot-Product Attention",
                icon: <FileText size={20} />
            }
        ]
    },
    {
        title: "Phase III: The Frontier",
        subtitle: "Retrieval, Reasoning, and Safety (Acts 6-8)",
        description: "Building systems that can work, remember, and align with human values.",
        color: "bg-amber-50 dark:bg-amber-900/20",
        borderColor: "border-amber-200 dark:border-amber-800",
        icon: <ShieldAlert size={24} className="text-amber-600 dark:text-amber-400" />,
        acts: [
            {
                id: 6,
                title: "Act 6: Multimodality",
                component: (props: { onComplete: () => void }) => <Act6_Multimodality onComplete={props.onComplete} />,
                time: "2 Hours",
                question: "How do we give the model infinite memory?",
                topics: ["Embeddings vs Keywords", "Curse of Dimensionality", "HNSW Indexing"],
                lab: "Chat with your PDF (RAG Pipeline)",
                math: "Cosine Similarity vs Euclidean",
                icon: <Layout size={20} />
            },
            {
                id: 7,
                title: "Act 7: Agents",
                component: (props: { onComplete: () => void }) => <Act7_Agents onComplete={props.onComplete} />,
                time: "2 Hours",
                question: "How do we move from 'Chat' to 'Work'?",
                topics: ["ReAct Pattern (Reason+Act)", "Cognitive Architectures", "Tree of Thoughts"],
                lab: "The Research Assistant Agent",
                math: "Graph State Traversal",
                icon: <Network size={20} />
            },
            {
                id: 8,
                title: "Act 8: Safety & Human Role",
                component: (props: { onComplete: () => void }) => <Act8_Safety onComplete={props.onComplete} />,
                time: "1.5 Hours",
                question: "How do we ensure it aligns with us?",
                topics: ["Specs Gaming & Reward Hacking", "RLHF & Constitutional AI", "The Waluigi Effect"],
                lab: "Red Teaming & Jailbreaking",
                math: "Inverse Scaling Laws",
                icon: <ShieldAlert size={20} />
            }
        ]
    }
];

export const GenAISyllabus: Act[] = GenAIPhases.flatMap(phase => phase.acts);
