import { motion } from "motion/react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Sparkles } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-center dark:text-white">
              Professional Summary
            </h2>
          </div>

          <Card className="border-2 border-blue-100 dark:border-blue-900 shadow-xl hover:shadow-2xl transition-shadow duration-300 dark:bg-gray-800">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Performance-driven Backend Developer with <span className="font-semibold text-blue-600">over 2 years of experience at Accenture</span> specializing in{" "}
                <span className="font-semibold dark:text-white">Python, Django, and Scalable API Development</span>.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                Expert in optimizing SQL queries and building automated internal tools that{" "}
                <span className="font-semibold text-green-600">improve team productivity by 25%</span>.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                Proven track record in transitioning from{" "}
                <span className="font-semibold dark:text-white">Associate to Analyst</span> through consistent delivery of clean, maintainable code and robust backend architectures.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                Currently leveraging <span className="font-semibold text-purple-600">AI Automation</span> (via{" "}
                <a href="https://youtube.com/@AISimplifiedLab" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
                  @aisimplifiedlab
                </a>) and exploring AWS, Docker, and Asynchronous Processing to build the next generation of enterprise-level applications.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}