import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import {
  FaJava,
  FaDatabase,
  FaProjectDiagram,
  FaBoxes,
  FaLayerGroup,
  FaUsers,
  FaChartBar,
} from "react-icons/fa";

import {
  SiDotnet,
  SiAngular,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiFlutter,
  SiBootstrap,
  SiDevexpress,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMongodb,
  SiPostgresql,
   SiMysql,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

import { TbBrandCSharp, TbApi, TbSql } from "react-icons/tb";

// Skills agrupadas por categoría (el nombre del grupo se traduce en src/i18n.js)
const groups = [
  {
    id: "backend",
    skills: [
      { icon: <TbBrandCSharp />, name: "C#" },
      { icon: <SiDotnet />, name: ".NET / ASP.NET Core" },
      { icon: <SiDotnet />, name: "ASP.NET MVC" },
      { icon: <TbApi />, name: "APIs REST" },
      { icon: <FaDatabase />, name: "Entity Framework" },
      { icon: <FaDatabase />, name: "Dapper" },
      { icon: <SiNodedotjs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <FaJava />, name: "Java" },
      { icon: <SiPhp />, name: "PHP" },
    ],
  },
  {
    id: "frontend",
    skills: [
      { icon: <SiAngular />, name: "Angular" },
      { icon: <SiReact />, name: "React" },
      { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <SiHtml5 />, name: "HTML5" },
      { icon: <SiCss />, name: "CSS3" },
      { icon: <SiDevexpress />, name: "DevExpress / DevExtreme" },
      { icon: <SiBootstrap />, name: "Bootstrap" },
      { icon: <SiFlutter />, name: "Flutter" },
    ],
  },
  {
    id: "data",
    skills: [
      { icon: <TbSql />, name: "SQL Server" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <SiMongodb />, name: "MongoDB" },
    ],
  },
  {
    id: "tools",
    skills: [
      { icon: <FaProjectDiagram />, name: "Clean Architecture" },
      { icon: <FaBoxes />, name: "DDD" },
      { icon: <FaLayerGroup />, name: "MVC" },
      { icon: <FaUsers />, name: "Scrum" },
      { icon: <SiGit />, name: "Git" },
      { icon: <SiGithub />, name: "GitHub" },
      { icon: <SiFigma />, name: "Figma" },
      { icon: <FaChartBar />, name: "Power BI" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function Skills() {
  const { t } = useTranslation();

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">{t("skills.title")}</h2>

      <div className="skills-groups">
        {groups.map((group) => (
          <div className="skills-group" key={group.id}>
            <h3>{t(`skills.groups.${group.id}`)}</h3>

            <motion.div
              className="skills-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {group.skills.map((skill) => (
                <motion.div
                  className="skill-card"
                  key={skill.name}
                  variants={itemVariants}
                >
                  <div className="skill-icon">{skill.icon}</div>
                  <p>{skill.name}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;
