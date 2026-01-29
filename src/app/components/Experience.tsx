import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Briefcase, TrendingUp, Target, Zap } from "lucide-react";

const experiences = [
  {
    title: "Analyst – Python Developer",
    company: "Accenture",
    period: "Mar 2025 – Present",
    location: "Hyderabad, India",
    highlights: [
      {
        type: "Situation",
        text: "Manual pre-checks for SQL/PLSQL queries were causing delays in Change Request (CR) implementations.",
      },
      {
        type: "Action",
        text: "Architected and deployed an Internal SQL Validator using Flask, automating the validation of complex database queries.",
      },
      {
        type: "Result",
        text: "Boosted team productivity by 25% and significantly reduced manual review effort while ensuring zero production errors across backend releases.",
        highlight: true,
      },
      {
        type: "Situation",
        text: "Needed to ensure backend stability for high-stakes operational tools.",
      },
      {
        type: "Action",
        text: "Refactored legacy codebases and implemented Django ORM optimizations and strict debugging protocols.",
      },
      {
        type: "Result",
        text: "Improved backend reliability and maintained a zero-rollback deployment record during quarterly releases.",
        highlight: true,
      },
    ],
  },
  {
    title: "Associate Software Engineer – Python Developer",
    company: "Accenture",
    period: "Jul 2023 – Feb 2025",
    location: "Hyderabad, India",
    highlights: [
      {
        type: "Situation",
        text: "High volume of daily production incidents was impacting data integrity in banking datasets.",
      },
      {
        type: "Action",
        text: "Developed automated Python scripts and utilized Linux-based troubleshooting to resolve 20+ daily incidents.",
      },
      {
        type: "Result",
        text: "Maintained 100% data integrity across critical datasets and reduced incident resolution time.",
        highlight: true,
      },
      {
        type: "Situation",
        text: "Slow-performing database queries were affecting application response times.",
      },
      {
        type: "Action",
        text: "Analyzed and optimized SQL queries, implementing better indexing and efficient data models.",
      },
      {
        type: "Result",
        text: "Enhanced system performance and ensured backend reliability through collaborative peer code reviews.",
        highlight: true,
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-center dark:text-white">
              Professional Experience
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="border-2 hover:shadow-2xl transition-all duration-300 hover:border-blue-200 dark:bg-gray-800 dark:border-gray-700 dark:hover:border-blue-700">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-800">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <CardTitle className="text-2xl mb-2 dark:text-white">
                          {exp.title}
                        </CardTitle>
                        <div className="flex flex-wrap items-center gap-2 text-gray-600 dark:text-gray-300">
                          <span className="font-semibold dark:text-white">{exp.company}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      <Badge className="w-fit bg-blue-600 hover:bg-blue-700">
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {exp.highlights.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: idx * 0.1 }}
                          className="flex gap-3"
                        >
                          <div className="mt-1">
                            {item.type === "Situation" && (
                              <Target className="w-5 h-5 text-orange-500" />
                            )}
                            {item.type === "Action" && (
                              <Zap className="w-5 h-5 text-blue-500" />
                            )}
                            {item.type === "Result" && (
                              <TrendingUp className="w-5 h-5 text-green-500" />
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700 dark:text-gray-200">
                              {item.type}:{" "}
                            </span>
                            <span
                              className={
                                item.highlight
                                  ? "text-gray-900 dark:text-gray-100 font-medium"
                                  : "text-gray-700 dark:text-gray-300"
                              }
                            >
                              {item.text}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}