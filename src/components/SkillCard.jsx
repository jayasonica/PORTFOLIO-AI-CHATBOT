import { Code2, BrainCircuit, ChartNoAxesCombined, Wrench } from "lucide-react";
const icons = [Code2, BrainCircuit, ChartNoAxesCombined, Wrench];
export default function SkillCard({ group, index }) {
  const Icon = icons[index % icons.length];
  return (
    <article className="skill-card glass-card">
      <div className="skill-icon">
        <Icon size={21} />
      </div>
      <h3>{group.category}</h3>
      <div className="tag-list">
        {group.items.map((x) => (
          <span className="tag" key={x}>
            {x}
          </span>
        ))}
      </div>
    </article>
  );
}
