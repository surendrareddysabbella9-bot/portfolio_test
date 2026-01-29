import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";

const projects = [
  {
    title: "Job Application Tracker API",
    description:
      "Engineered a RESTful API featuring JWT Authentication, filtering, and pagination for secure tracking.",
    details: [
      "JWT Authentication for secure user access",
      "Advanced filtering and pagination",
      "Modular backend logic with comprehensive API documentation",
      "Streamlined frontend integration",
    ],
    tech: ["DRF", "JWT", "MySQL", "RESTful APIs"],
    demo: "https://job-application-tracker-api-wyav.onrender.com",
    github: "https://github.com/anilreddysbs/Job-Application-Tracker-API.git",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "MyBlog Platform",
    description:
      "Developed a full-stack blogging application with PostgreSQL, implementing secure User Authentication and full CRUD functionality.",
    details: [
      "Full CRUD operations for blog posts",
      "Secure user authentication system",
      "Integrated search features and pagination",
      "Scalable content delivery system",
    ],
    tech: ["Django", "PostgreSQL", "HTML/CSS", "Authentication"],
    demo: "https://myblog-demo.onrender.com",
    github: "https://github.com/anilreddysbs/My_Blog_Django.git",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Email Notification System (Async)",
    description:
      "Implemented asynchronous task queues using Celery and Redis to handle high-volume email delivery.",
    details: [
      "High-volume email delivery system",
      "Celery and Redis async task queues",
      "Integrated retry logic and scheduled tasks",
      "Admin-side monitoring for system health",
    ],
    tech: ["Django", "Celery", "Redis", "Async Processing"],
    github: "https://github.com/anilreddysbs/django-celery-email-project.git",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Internal SQL Validator",
    description:
      "Built an automation engine to validate SQL syntax and logic, reducing manual human error in database implementation by over 20%.",
    details: [
      "Automated SQL syntax and logic validation",
      "Reduced manual errors by 20%+",
      "Streamlined database change requests",
      "Flask-based automation engine",
    ],
    tech: ["Flask", "Python", "SQL", "Automation"],
    demo: "https://job-application-tracker-api-wyav.onrender.com",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <FolderGit2 className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-center dark:text-white">
              Technical Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 overflow-hidden dark:bg-gray-800 dark:border-gray-700">
                  <div
                    className={`h-2 bg-gradient-to-r ${project.gradient}`}
                  />
                  <CardHeader>
                    <CardTitle className="text-xl mb-2 dark:text-white">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {project.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <span className="text-blue-600 mt-1">▸</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      {project.demo && (
                        <Button asChild size="sm" className="flex-1">
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                      {project.github && (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="flex-1"
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            GitHub
                          </a>
                        </Button>
                      )}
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