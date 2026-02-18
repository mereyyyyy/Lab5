import UserCard from "./components/UserCard";
import SkillList from "./components/SkillList";
import type { Skill, User } from "./types";

export default function App() {
  const user: User = {
    name: "Aliya",
    email: "aliya@mail.com",
    age: 20,
  };

  const skills: Skill[] = [
    { id: 1, name: "React", level: "Intermediate" },
    { id: 2, name: "TypeScript", level: "Beginner" },
    { id: 3, name: "Git", level: "Expert" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <UserCard user={user} isActive={true}>
        <p><b>Bio:</b> I am learning React + TypeScript.</p>
      </UserCard>

      <h3 style={{ marginTop: 16 }}>Skills</h3>
      <SkillList skills={skills} />
    </div>
  );
}
