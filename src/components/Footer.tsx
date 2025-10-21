import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/sabeetha365"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sabeetha-m-97ba41248/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:sabeethanbarasu@gmail.com"
              className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground text-center flex items-center gap-1">
            © {currentYear} M Sabeetha. Built with <Heart className="h-4 w-4 text-accent inline" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
