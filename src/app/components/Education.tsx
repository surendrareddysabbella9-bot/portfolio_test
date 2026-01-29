import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { GraduationCap, Award, Code, TrendingUp } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-center dark:text-white">
              Education & Certifications
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-2 hover:shadow-xl transition-all duration-300 hover:border-blue-200 dark:bg-gray-800 dark:border-gray-700 dark:hover:border-blue-700">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-800">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <span className="dark:text-white">Education</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-xl mb-2 dark:text-white">
                    B.Tech in Computer Science and Engineering
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    Lakireddy Bali Reddy College of Engineering
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <Badge className="bg-green-600 hover:bg-green-700">
                      CGPA: 8.93/10.0
                    </Badge>
                    <Badge variant="secondary">
                      Academic Distinction
                    </Badge>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    Graduated with academic excellence, building a strong foundation in computer science fundamentals, algorithms, and software engineering principles.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Certifications & Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-2 hover:shadow-xl transition-all duration-300 hover:border-purple-200 dark:bg-gray-800 dark:border-gray-700 dark:hover:border-purple-700">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <span className="dark:text-white">Certifications & Achievements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold dark:text-white">Python & Django Web Development</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Udemy Certification</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Code className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold dark:text-white">100+ Coding Challenges</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">HackerRank & LeetCode</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold dark:text-white">Promoted to Analyst</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Accenture - Performance Excellence</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}