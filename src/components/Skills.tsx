import { Code2, Database, Globe, GitBranch, Smartphone, Palette } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend Development",
      skills: ["React.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      icon: Database,
      title: "Backend & Database",
      skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"],
    },
    {
      icon: Globe,
      title: "Web Technologies",
      skills: ["Responsive Design", "Progressive Web Apps", "SEO Optimization", "Web Performance"],
    },
    {
      icon: GitBranch,
      title: "Tools & Version Control",
      skills: ["Git", "GitHub", "VS Code", "npm/yarn", "Webpack", "Vite"],
    },
    {
      icon: Smartphone,
      title: "UI/UX Design",
      skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research"],
    },
    {
      icon: Palette,
      title: "Additional Skills",
      skills: ["Problem Solving", "Team Collaboration", "Agile/Scrum", "Documentation"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
          Technical <span className="text-accent">Skills</span>
        </h2>
        <div className="w-20 h-1 bg-accent mx-auto mb-4"></div>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          Expertise across modern web technologies and development tools
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:transform hover:scale-105 hover:shadow-[var(--glow-primary)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <category.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 text-xs font-medium bg-secondary/50 text-foreground rounded-full border border-border group-hover:border-accent/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
