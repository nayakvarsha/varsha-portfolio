import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { config } from "../../constants/config";
import { fadeIn } from "../../utils/motion";

const certifications = [
  "Google Cloud — Introduction to Generative AI",
  "Oracle Cloud Infrastructure — Certified AI Foundations Associate",
  "AWS Foundations — Getting Started with the AWS Cloud Essentials",
  "Agile Scrum Master",
  "Lean Project Management Yellow Belt",
  "Skills4Future — Green Skills and AI",
];

const Credentials = () => (
  <>
    <Header useMotion={true} p="Education & credentials" h2="Learning with purpose." />
    <div className="mt-10 grid gap-7 md:grid-cols-2">
      <motion.div variants={fadeIn("right", "spring", 0.1, 0.75)} className="bg-tertiary rounded-2xl p-7">
        <p className="text-secondary text-sm uppercase tracking-widest">2023 – 2027</p>
        <h3 className="mt-3 text-xl font-bold text-white">B.Tech — Computer Science Engineering</h3>
        <p className="mt-2 text-secondary">Software Engineering · Ajeenkya DY Patil University, Pune</p>
        <p className="mt-4 text-white">CGPA: <span className="font-bold text-[#915EFF]">9.25</span></p>
      </motion.div>
      <motion.div variants={fadeIn("left", "spring", 0.1, 0.75)} className="bg-tertiary rounded-2xl p-7">
        <h3 className="text-xl font-bold text-white">Certifications</h3>
        <ul className="mt-4 space-y-3">
          {certifications.map((item) => <li key={item} className="text-secondary flex gap-3 text-sm"><span className="text-[#915EFF]">▹</span>{item}</li>)}
        </ul>
      </motion.div>
    </div>
  </>
);

export default SectionWrapper(Credentials, "credentials");
