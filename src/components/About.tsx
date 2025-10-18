import { GraduationCap, Code2, Briefcase } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate Full Stack Developer with a strong foundation in modern web technologies. 
                With my M.E in Computer Science and Engineering from KGiSL, I bring both theoretical knowledge 
                and practical experience to every project.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in building responsive, user-friendly applications using React, JavaScript, and 
                cutting-edge frameworks. My goal is to create digital experiences that not only look great but 
                also solve real-world problems efficiently.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, I'm constantly learning new technologies and contributing to open-source 
                projects to stay at the forefront of web development.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Education</h3>
                    <p className="text-sm text-muted-foreground">M.E - Computer Science & Engineering</p>
                    <p className="text-xs text-muted-foreground">KGiSL Institute</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Code2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Specialization</h3>
                    <p className="text-sm text-muted-foreground">Full Stack Development</p>
                    <p className="text-xs text-muted-foreground">React, JavaScript, Modern Web Tech</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Briefcase className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Experience</h3>
                    <p className="text-sm text-muted-foreground">Multiple Projects & Freelance</p>
                    <p className="text-xs text-muted-foreground">E-commerce, Nutrition, Task Management</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
