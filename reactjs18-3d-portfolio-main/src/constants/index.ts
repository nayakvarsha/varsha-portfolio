import type { TNavLink, TService, TTechnology, TExperience, TProject } from "../types";
import {
  mobile, backend, creator, web, javascript, html, css,
  reactjs, tailwind, nodejs, mongodb, git, docker, refundguard, churn, devgenome,
  threejs, cpp, java, python, api,
} from "../assets";

export const navLinks: TNavLink[] = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "tech", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "credentials", title: "Education" },
  { id: "contact", title: "Contact" },
];

const services: TService[] = [
  { title: "Software & Full-Stack Development", icon: web },
  { title: "AI / ML Engineering", icon: backend },
  { title: "Quality Assurance & Testing", icon: mobile },
  { title: "Data-Driven Problem Solving", icon: creator },
];

const technologies: TTechnology[] = [
  { name: "C / C++", icon: cpp },
  { name: "Java", icon: java },
  { name: "Python", icon: python },
  { name: "JavaScript", icon: javascript },
  { name: "React.js", icon: reactjs },
  { name: "HTML5", icon: html },
  { name: "CSS3", icon: css },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node.js", icon: nodejs },
  { name: "REST APIs", icon: api },
  { name: "MySQL / MongoDB", icon: mongodb },
  { name: "Git & GitHub", icon: git },
  { name: "Docker", icon: docker },
  { name: "Three.js", icon: threejs },
];

const experiences: TExperience[] = [
  {
    title: "QA Intern",
    companyName: "PRAM Platform (Remote)",
    icon: backend,
    iconBg: "#E6DEDD",
    date: "Jan 2026 – Mar 2026",
    points: [
      "Completed 150+ hours of on-the-job training in technical and functional testing of the PRAM Edu mobile app.",
      "Executed 80+ manual test cases covering login, course navigation, collaboration, and content synchronization.",
      "Logged and tracked 30+ defects with detailed bug reports using Jira, Excel, and Google Sheets.",
      "Participated in test planning, execution, regression testing, defect analysis, and QA sign-off documentation.",
      "Applied Object-Oriented Programming principles and test-case design practices.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "RefundGuard — AI Refund Integrity & Leakage Controller",
    description:
      "An end-to-end refund integrity system designed to detect duplicate refunds, over-refunds, unmatched payments, and ledger mismatches. Built a data generator, deterministic invariant rule engine, AI investigation layer, severity and exposure scoring, counterfactual simulator, FastAPI backend, and dashboard. Automated validation across 10,200 records with 0% false positives and zero missed violations.",
    tags: ["Python", "FastAPI", "Rule Engine", "AI Investigation", "HTML/CSS/JS", "QA Validation"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient"][i % 3] })),
    image: refundguard,
    sourceCodeLink: "https://github.com/nayakvarsha/Refundguard",
  },
  {
    name: "Customer Churn Predictor",
    description:
      "An end-to-end churn prediction pipeline trained on 7,043 telecom customers. Compared Logistic Regression, Random Forest, and XGBoost using 5-fold stratified cross-validation. The final XGBoost model achieved 0.842 ROC-AUC and 0.654 PR-AUC; SHAP explanations and a Streamlit interface present churn probability and risk labels.",
    tags: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SHAP", "Streamlit"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient"][i % 3] })),
    image: churn,
    sourceCodeLink: "https://github.com/nayakvarsha/churn-predictor",
  },
  {
    name: "DevGenome — Developer DNA Analyzer",
    description:
      "A full-stack platform that analyzes GitHub repositories to build a Developer DNA profile across coding consistency, code quality, testing discipline, and refactoring. Includes code-similarity detection, a timed server-graded ownership-verification quiz, GitHub OAuth2, real-time analysis progress over WebSockets, and downloadable PDF reports.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "JGit", "WebSocket", "React", "Docker"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient"][i % 3] })),
    image: devgenome,
    sourceCodeLink: "https://github.com/nayakvarsha/Devgenome",
  },
];

export { services, technologies, experiences, projects };
