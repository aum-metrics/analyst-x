export interface Act {
    id: number;
    title: string;
    component: React.ComponentType<{ onComplete: () => void }>;
    // Syllabus Metadata
    time: string;
    question: string;
    topics: string[];
    lab: string;
    math?: string; // Concept or math topic
    icon?: React.ReactNode;
}

export interface Phase {
    title: string;
    subtitle: string;
    description: string;
    color: string;
    borderColor: string;
    icon: React.ReactNode;
    acts: Act[];
}

export interface Course {
    id: string;
    title: string;
    phases: Phase[];
}
