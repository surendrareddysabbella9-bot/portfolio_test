import { motion } from "motion/react";
import { Badge } from "@/app/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Code2, Database, Cloud, Wrench, Zap, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python (Expert)", "SQL (PostgreSQL, MySQL)", "Bash Scripting", "JavaScript"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Frameworks",
    icon: Database,
    skills: ["Django", "Django REST Framework (DRF)", "Flask"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Asynchronous & Tools",
    icon: Zap,
    skills: [
      "Celery",
      "Redis",
      "Docker (Learning)",
      "Git",
      "Linux",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS (S3/EC2)", "CI/CD Concepts", "Postman", "ServiceNow"],
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "Backend Concepts",
    icon: Wrench,
    skills: [
      "RESTful APIs",
      "JWT Authentication",
      "Microservices",
      "Unit Testing",
      "Query Optimization",
      "SDLC",
    ],
    color: "from-purple-500 to-pink-500",
  },
];

const skillsMatrix = [
  {
    category: "Backend Core",
    technologies: ["Python", "Django", "Django REST Framework", "Flask", "OOP"],
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Data & Storage",
    technologies: ["PostgreSQL", "MySQL", "Redis", "Query Optimization"],
    icon: Database,
    color: "from-green-500 to-emerald-500",
  },
  {
    category: "DevOps/Cloud",
    technologies: ["AWS (S3/EC2)", "Docker", "Git", "Linux", "CI/CD"],
    icon: Cloud,
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Async Processing",
    technologies: ["Celery", "Redis Queues", "Task Scheduling"],
    icon: Zap,
    color: "from-orange-500 to-red-500",
  },
  {
    category: "AI & Innovation",
    technologies: ["AI Agent Frameworks", "Content Strategy (@aisimplifiedlab)"],
    icon: Sparkles,
    color: "from-pink-500 to-purple-500",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
            Comprehensive skill set optimized for modern backend development
          </p>

          {/* First row: 3 skill categories */}
          <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto mb-8">
            {skillCategories.slice(0, 3).map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] min-w-[300px]"
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-4 text-xl">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <span className="font-semibold dark:text-white">{category.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="text-base py-1.5 px-4 hover:bg-blue-100 transition-colors cursor-default"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Second row: 2 skill categories (centered) */}
          <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto mb-16">
            {skillCategories.slice(3, 5).map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                  className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(50%-16px)] min-w-[300px] max-w-[400px]"
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-4 text-xl">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <span className="font-semibold">{category.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="text-base py-1.5 px-4 hover:bg-blue-100 transition-colors cursor-default"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Skill Matrix & ATS Optimization */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-center mb-10 dark:text-white">
              Skill Matrix
            </h3>

            {/* First row: 3 skill matrix items */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              {skillsMatrix.slice(0, 3).map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.category}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="w-full lg:w-[calc(33.333%-22px)] min-w-[300px]"
                  >
                    <Card className="h-full border-2 hover:shadow-2xl transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
                      <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 pb-4">
                        <CardTitle className="flex items-center gap-4">
                          <div
                            className={`p-3 rounded-xl bg-gradient-to-r ${item.color}`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-xl font-semibold dark:text-white">{item.category}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-5">
                        <div className="flex flex-wrap gap-3">
                          {item.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              className={`bg-gradient-to-r ${item.color} text-white hover:opacity-90 text-base py-1.5 px-4`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Second row: 2 skill matrix items (centered) */}
            <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
              {skillsMatrix.slice(3).map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.category}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: (index + 3) * 0.1 }}
                    className="w-full lg:w-[calc(50%-16px)] min-w-[300px] max-w-[400px]"
                  >
                    <Card className="h-full border-2 hover:shadow-2xl transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
                      <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 pb-4">
                        <CardTitle className="flex items-center gap-4">
                          <div
                            className={`p-3 rounded-xl bg-gradient-to-r ${item.color}`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-xl font-semibold">{item.category}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-5">
                        <div className="flex flex-wrap gap-3">
                          {item.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              className={`bg-gradient-to-r ${item.color} text-white hover:opacity-90 text-base py-1.5 px-4`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}