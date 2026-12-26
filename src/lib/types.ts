export type UserRole = "student" | "teacher" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  grade?: number;
  className?: string;
  avatarInitials: string;
  points: number;
  badges: string[];
  joinedAt: string;
}

export interface LessonExercise {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  durationMinutes: number;
  objectives: string[];
  introduction: string;
  theory: {
    heading: string;
    body: string;
    formula?: string;
    note?: string;
  }[];
  definitions: { term: string; meaning: string }[];
  examples: { title: string; equation?: string; solution: string }[];
  videoSummary?: { title: string; duration: string; caption: string };
  exercises: LessonExercise[];
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  grade: number;
  description: string;
  durationHours: number;
  accentColor: string;
  botanicalMotif: "wisteria" | "rose" | "peach" | "violet" | "plum";
  instructor: string;
  chapters: Chapter[];
}

export type ElementCategory =
  | "alkali-metal"
  | "alkaline-earth"
  | "transition-metal"
  | "post-transition"
  | "metalloid"
  | "nonmetal"
  | "halogen"
  | "noble-gas"
  | "lanthanide"
  | "actinide";

export interface ChemicalElement {
  number: number;
  symbol: string;
  nameVi: string;
  nameEn: string;
  atomicMass: string;
  category: ElementCategory;
  group: number;
  period: number;
  electronConfig: string;
  stateAtRoom: "Rắn" | "Lỏng" | "Khí";
  electronegativity?: number;
  properties: string[];
  applications: string[];
  funFact: string;
}

export interface MoleculeAtom {
  id: string;
  element: string;
  x: number;
  y: number;
  z: number;
  color: string;
  radius: number;
}

export interface MoleculeBond {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

export interface MoleculeData {
  id: string;
  nameVi: string;
  formula: string;
  geometry: string;
  bondAngle: string;
  molarMass: string;
  description: string;
  natureConnection: string;
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
}

export interface LabExperiment {
  id: string;
  title: string;
  category: string;
  grade: string;
  objective: string;
  safetyNote: string;
  equation: string;
  reagents: { name: string; formula: string; color: string }[];
  steps: {
    label: string;
    action: string;
    observation: string;
    liquidColor: string;
    hasBubbles?: boolean;
    hasPrecipitate?: boolean;
    precipitateColor?: string;
    phValue?: number;
    temperatureC?: number;
  }[];
  explanation: string;
  conclusion: string;
  question: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "equation" | "element" | "true-false" | "formula";
  grade: number;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface QuizAttempt {
  id: string;
  title: string;
  score: number;
  total: number;
  date: string;
  pointsEarned: number;
}

export interface ClassGroup {
  id: string;
  name: string;
  grade: number;
  teacherName: string;
  studentCount: number;
  activeAssignments: number;
}
