import type { Skill } from "../types";

interface SkillListProps {
  skills: Skill[];
}

function levelBadge(level: Skill["level"]) {
  const style: React.CSSProperties = {
    padding: "2px 8px",
    borderRadius: 8,
    border: "1px solid #999",
    marginLeft: 8,
    fontSize: 12,
  };

  const label =
    level === "Beginner" ? "🟢 Beginner" :
    level === "Intermediate" ? "🟡 Intermediate" :
    "🔴 Expert";

  return <span style={style}>{label}</span>;
}

export default function SkillList({ skills }: SkillListProps) {
  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill.id}>
          {skill.name} - {skill.level} {levelBadge(skill.level)}
        </li>
      ))}
    </ul>
  );
}
