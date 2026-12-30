type TSection = { p: string; h2: string; content?: string };
type TConfig = {
  html: { title: string; fullName: string; email: string };
  hero: { name: string; p: string[] };
  contact: { form: { name: { span: string; placeholder: string }; email: { span: string; placeholder: string }; message: { span: string; placeholder: string } } } & TSection;
  sections: { about: Required<TSection>; experience: TSection; feedbacks: TSection; tech: TSection; works: Required<TSection> };
};

export const config: TConfig = {
  html: { title: "Varsha Nayak | Portfolio", fullName: "Varsha Nayak", email: "nayakvarsha508@gmail.com" },
  hero: {
    name: "Varsha Nayak",
    p: ["Software Developer & AI/ML Engineer", "Building practical software and intelligent, data-driven solutions"],
  },
  contact: {
    p: "Get in touch",
    h2: "Let's connect.",
    form: {
      name: { span: "Your Name", placeholder: "What's your name?" },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: { span: "Your Message", placeholder: "Tell me about an opportunity or idea..." },
    },
  },
  sections: {
    about: {
      p: "A little about me",
      h2: "Building across software & AI.",
      content: `I'm a Computer Science Engineering (Software Engineering) student at Ajeenkya DY Patil University, Pune, with a 9.25 CGPA. I enjoy building useful software from end to end — from full-stack applications and backend APIs to machine-learning workflows that turn data into actionable insights. My experience also includes hands-on quality assurance, test design, regression testing, and defect tracking. I bring together software engineering fundamentals, practical AI/ML, and a quality-first mindset to solve real-world problems.`,
    },
    experience: { p: "Where I've gained experience", h2: "Work Experience." },
    tech: { p: "Tools I work with", h2: "Skills & Technologies." },
    feedbacks: { p: "Credentials", h2: "Certifications." },
    works: {
      p: "Selected work",
      h2: "Projects.",
      content: `A selection of projects that demonstrate my range across software development, applied machine learning, backend engineering, and quality-focused validation.`,
    },
  },
};
