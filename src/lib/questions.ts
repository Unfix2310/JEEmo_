
export interface Question {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

export interface Topic {
  id: string;
  name: string;
  questions: Question[];
}

export interface Subject {
  id: string;
  name: string;
  topics: Topic[];
}

export const questionsData: Subject[] = [
  {
    id: "physics",
    name: "Physics",
    topics: [
      {
        id: "thermodynamics",
        name: "Thermodynamics",
        questions: [
          {
            id: "thermo_q1",
            question:
              "In an adiabatic process, which of the following remains constant?",
            options: [
              { id: "A", text: "Temperature" },
              { id: "B", text: "Pressure" },
              { id: "C", text: "Heat" },
              { id: "D", text: "Volume" },
            ],
            correctAnswer: "C",
            explanation:
              "An adiabatic process is one where there is no heat transfer between the system and its surroundings (Q=0). Temperature, pressure, and volume can all change.",
          },
          {
            id: "thermo_q2",
            question: "The first law of thermodynamics is a statement of:",
            options: [
              { id: "A", text: "Conservation of energy" },
              { id: "B", text: "Conservation of momentum" },
              { id: "C", text: "Conservation of charge" },
              { id: "D", text: "Second Law of Motion" },
            ],
            correctAnswer: "A",
            explanation:
              "The first law of thermodynamics, ΔU = Q - W, is a version of the law of conservation of energy, adapted for thermodynamic processes.",
          },
          {
            id: "thermo_q3",
            question: "The efficiency of a Carnot engine depends on:",
            options: [
              { id: "A", text: "The working substance" },
              { id: "B", text: "The temperatures of the source and sink" },
              { id: "C", text: "The pressure of the working substance" },
              { id: "D", text: "The volume of the working substance" },
            ],
            correctAnswer: "B",
            explanation:
              "The efficiency of a Carnot engine is given by η = 1 - (Tc/Th), where Tc and Th are the absolute temperatures of the cold and hot reservoirs (sink and source), respectively. It is independent of the nature of the working substance.",
          },
        ],
      },
      {
        id: "kinematics",
        name: "Kinematics",
        questions: [
          {
            id: "kinematics_q1",
            question:
              "A ball is thrown vertically upward. At the highest point of its trajectory, what are its velocity and acceleration?",
            options: [
              { id: "A", text: "v = 0, a = 0" },
              { id: "B", text: "v = 0, a = 9.8 m/s² down" },
              { id: "C", text: "v = max, a = 0" },
              { id: "D", text: "v = 0, a = 9.8 m/s² up" },
            ],
            correctAnswer: "B",
            explanation:
              "At the highest point, the instantaneous velocity is zero as it changes direction. However, the acceleration due to gravity is always acting downwards with a constant value of g ≈ 9.8 m/s².",
          },
          {
            id: "kinematics_q2",
            question: "Which of the following is a scalar quantity?",
            options: [
              { id: "A", text: "Displacement" },
              { id: "B", text: "Velocity" },
              { id: "C", text: "Speed" },
              { id: "D", text: "Acceleration" },
            ],
            correctAnswer: "C",
            explanation: "Speed is a scalar quantity as it only has magnitude and no direction. Displacement, velocity, and acceleration are vector quantities as they have both magnitude and direction.",
          },
        ],
      },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    topics: [
      {
        id: "chemical_bonding",
        name: "Chemical Bonding",
        questions: [
          {
            id: "chem_bond_q1",
            question: "What type of bond is formed between two non-metal atoms?",
            options: [
              { id: "A", text: "Ionic Bond" },
              { id: "B", text: "Covalent Bond" },
              { id: "C", text: "Metallic Bond" },
              { id: "D", text: "Hydrogen Bond" },
            ],
            correctAnswer: "B",
            explanation: "A covalent bond is formed by the sharing of electrons between two non-metal atoms.",
          },
          {
            id: "chem_bond_q2",
            question: "The geometry of the methane (CH4) molecule is:",
            options: [
              { id: "A", text: "Linear" },
              { id: "B", text: "Trigonal planar" },
              { id: "C", text: "Tetrahedral" },
              { id: "D", text: "Octahedral" },
            ],
            correctAnswer: "C",
            explanation: "In methane (CH4), the central carbon atom forms four single covalent bonds with four hydrogen atoms. According to VSEPR theory, to minimize repulsion, these bonds arrange themselves in a tetrahedral geometry with a bond angle of 109.5 degrees.",
          },
        ],
      },
    ],
  },
  {
    id: "mathematics",
    name: "Mathematics",
    topics: [
      {
        id: "calculus",
        name: "Calculus",
        questions: [
          {
            id: "calculus_q1",
            question: "What is the derivative of x² with respect to x?",
            options: [
              { id: "A", text: "2x" },
              { id: "B", text: "x" },
              { id: "C", text: "x³/3" },
              { id: "D", text: "2" },
            ],
            correctAnswer: "A",
            explanation: "Using the power rule for differentiation, d/dx(x^n) = nx^(n-1). For x², n=2, so the derivative is 2x^(2-1) = 2x.",
          },
           {
            id: "calculus_q2",
            question: "What is the integral of 2x dx?",
            options: [
              { id: "A", text: "x² + C" },
              { id: "B", text: "2 + C" },
              { id: "C", text: "x + C" },
              { id: "D", text: "2x² + C" },
            ],
            correctAnswer: "A",
            explanation: "Using the power rule for integration, ∫x^n dx = (x^(n+1))/(n+1) + C. For 2x, this is 2 * (x^(1+1))/(1+1) + C = 2 * (x²/2) + C = x² + C.",
          },
        ],
      },
    ],
  },
];
