import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Youtube, Sparkles, Lightbulb, Rocket } from "lucide-react";

export function AIInnovation() {
  return (
    <section id="ai-innovation" className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h2 className="text-4xl font-bold text-center dark:text-white">
              AI Innovation & Community
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-2 hover:shadow-2xl transition-all duration-300 overflow-hidden dark:bg-gray-800 dark:border-gray-700">
                <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500" />
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800">
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600">
                      <Youtube className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="dark:text-white">@AISimplifiedLab</div>
                      <div className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">
                        YouTube Channel
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Managing a technical channel focused on{" "}
                    <span className="font-semibold text-purple-600">AI tools and backend automation</span>{" "}
                    to drive productivity and help developers leverage the power of AI in their workflows.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-purple-100 dark:border-gray-600">
                      <Lightbulb className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-sm dark:text-white">Educational Content</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Simplified AI tutorials
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-purple-100 dark:border-gray-600">
                      <Rocket className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-sm dark:text-white">Automation Focus</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Backend productivity tools
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-purple-100 dark:border-gray-600">
                      <Sparkles className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-sm dark:text-white">Community Building</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Sharing knowledge
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <a
                      href="https://youtube.com/@AISimplifiedLab"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Youtube className="w-5 h-5 mr-2" />
                      Visit Channel
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
