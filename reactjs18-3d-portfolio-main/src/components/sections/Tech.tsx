import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { Header } from "../atoms/Header";
import { config } from "../../constants/config";

const skillGroups = [
  { title: "Programming", skills: "C · C++ · Java · Python · JavaScript" },
  { title: "Frontend", skills: "React.js · HTML5 · CSS3 · Tailwind CSS" },
  { title: "Backend & APIs", skills: "Node.js · Express.js · FastAPI · REST APIs" },
  { title: "Databases", skills: "MySQL · MongoDB · PostgreSQL · Supabase" },
  { title: "AI & Machine Learning", skills: "Machine Learning · scikit-learn · pandas · NumPy · XGBoost · SHAP · Generative AI · Prompt Engineering · LLM Integration" },
  { title: "Testing & Tools", skills: "Technical & Functional Testing · Mobile App QA · Regression Testing · Jira · Postman · Git · GitHub · Jupyter Notebook · Docker" },
];

const Tech = () => (
  <>
    <Header useMotion={true} {...config.sections.tech} />
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology) => (
        <div key={technology.name} className="flex w-24 flex-col items-center gap-2">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#fff8eb]">
            <img src={technology.icon} alt={technology.name} className="h-12 w-12 object-contain" />
          </div>
          <p className="text-center text-xs text-secondary">{technology.name}</p>
        </div>
      ))}
    </div>
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <div key={group.title} className="rounded-2xl border border-white/10 bg-tertiary p-6">
          <h3 className="text-lg font-bold text-white">{group.title}</h3>
          <p className="mt-3 text-sm leading-7 text-secondary">{group.skills}</p>
        </div>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "tech");
