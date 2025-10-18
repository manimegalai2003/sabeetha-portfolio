import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "GoldLady - Online Dress Shopping",
      description: "A modern e-commerce platform for fashion retail with responsive design, shopping cart functionality, and secure checkout process.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop",
      liveUrl: "https://funny-seahorse-ba1f36.netlify.app/shop#",
      codeUrl: "#",
      tags: ["React", "E-commerce", "Responsive Design"],
    },
    {
      title: "Dietitian Success Center",
      description: "A comprehensive nutrition management platform helping dietitians track client progress, meal plans, and dietary goals.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop",
      liveUrl: "#",
      codeUrl: "https://github.com/sabeetha365/nutrition",
      tags: ["React", "Health Tech", "Dashboard"],
    },
    {
      title: "Task Manager Application",
      description: "An intuitive task management app built with React and localStorage for efficient task tracking and productivity.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&auto=format&fit=crop",
      liveUrl: "#",
      codeUrl: "#",
      tags: ["React", "LocalStorage", "Productivity"],
    },
    {
      title: "Personal Portfolio",
      description: "A responsive portfolio website showcasing projects, skills, and professional experience with modern design patterns.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop",
      liveUrl: "#",
      codeUrl: "#",
      tags: ["React", "Portfolio", "Responsive"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
          Featured <span className="text-accent">Projects</span>
        </h2>
        <div className="w-20 h-1 bg-accent mx-auto mb-4"></div>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          A showcase of my recent work and personal projects
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:border-accent transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-[var(--glow-primary)]"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-display font-semibold mb-2 text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium bg-secondary/50 text-foreground rounded-full border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.liveUrl !== "#" && (
                    <Button
                      asChild
                      size="sm"
                      className="bg-accent hover:bg-accent/90 text-white"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.codeUrl !== "#" && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-accent text-accent hover:bg-accent hover:text-white"
                    >
                      <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
