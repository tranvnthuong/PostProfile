import { type Skill } from '@/types/blog';

interface SkillListProps {
    skills: Skill[];
    mode?: string;
    showPercent?: boolean;
}

export function SkillList({ skills, mode = 'progress', showPercent = true }: SkillListProps) {
    if (!skills.length) {
        return null;
    }

    return (
        <div className="space-y-4">
            {skills.map((skill) => {
                const level = Number(skill.level) || 0;

                if (mode === 'badge') {
                    return (
                        <span
                            key={skill.name}
                            className="bg-primary/10 text-primary inline-flex rounded-full px-3 py-1 text-sm font-medium"
                        >
                            {skill.name}
                            {showPercent && ` · ${level}%`}
                        </span>
                    );
                }

                return (
                    <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                            <span className="font-medium">{skill.name}</span>
                            {showPercent && <span className="text-muted-foreground">{level}%</span>}
                        </div>
                        <div className="bg-muted h-2 overflow-hidden rounded-full">
                            <div
                                className="bg-primary h-full rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(level, 100)}%` }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
