export interface User {
    name: string;
    age: number;
    email: string;
}

export type SkillLevel = "Beginner" | "Intermediate" | "Expert";

export interface Skill {
    id: number;
    name: string;
    level: SkillLevel;
}