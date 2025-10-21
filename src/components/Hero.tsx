import { Mail, Github, Linkedin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center animate-fade-in">
          <p className="text-muted-foreground text-lg mb-4 font-light">Hello, I'm</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-foreground via-accent to-primary bg-clip-text text-transparent animate-scale-in">
            M Sabeetha
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-accent mb-6">
            Full Stack Developer
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            M.E-CSE graduate <span className="text-accent font-medium"></span>, specializing in creating modern, responsive web applications with React, JavaScript, and cutting-edge technologies.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-[var(--glow-primary)] hover:shadow-[var(--glow-hover)] transition-all duration-300"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button
              onClick={() => scrollToSection("projects")}
              variant="outline"
              size="lg"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold transition-all duration-300"
            >
              View Projects
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/sabeetha365"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-secondary/50 backdrop-blur-sm flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sabeetha-m-97ba41248/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-secondary/50 backdrop-blur-sm flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:sabeethanbarasu@gmail.com"
              className="w-12 h-12 rounded-full bg-secondary/50 backdrop-blur-sm flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors animate-bounce"
      >
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </button>
    </section>
  );
};

export default Hero;
