import { GraduationCap, Code2, Briefcase, Calendar, MapPin, Award } from "lucide-react";

const About = () => {
  const experiences = [
    
    {
      role: "Assistant Professor",
      company: "Srisakthi Engineering and Technology",
      location: "Coimbatore, India",
      period: "2020 - Present",
      description: [
        "Served as Assistant Professor in the Department of Computer Science and Engineering .",
        "Delivered lectures on core computer science subjects such as programming, and database management systems.",
        "Guided students in academic projects, internships, and technical skill development.",
        "Organized and participated in workshops, seminars, and departmental events to enhance student learning outcomes.",
        "Mentored students in career development and higher education pathways."
      ],
      type: "academic"
    }
  ];


  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate Full Stack Developer with a strong foundation in modern web technologies. 
                With my M.E in Computer Science and Engineering, I bring both theoretical knowledge 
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

          {/* Professional Experience Section */}
          <div className="mt-20">
            <h3 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              Professional <span className="text-accent">Experience</span>
            </h3>
            <div className="w-20 h-1 bg-accent mx-auto mb-12"></div>

            {/* Timeline */}
            <div className="relative mb-16">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/20"></div>

              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative mb-12 ${
                    index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background z-10"></div>

                  <div
                    className={`ml-16 md:ml-0 ${
                      index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    } p-6 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 group hover:shadow-[var(--glow-primary)]`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                        <Briefcase className="h-5 w-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-foreground mb-1">{exp.role}</h4>
                        <p className="text-accent font-medium mb-2">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-accent mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <span
                      className={`inline-block mt-4 px-3 py-1 text-xs font-medium rounded-full ${
                        exp.type === "work"
                          ? "bg-accent/10 text-accent"
                          : exp.type === "freelance"
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {exp.type.charAt(0).toUpperCase() + exp.type.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
