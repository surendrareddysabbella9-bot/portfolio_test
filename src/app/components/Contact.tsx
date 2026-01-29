import { motion } from "motion/react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Github, Youtube, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <Send className="w-8 h-8" />
            <h2 className="text-4xl font-bold text-center">
              Let's Connect
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <p className="text-center text-lg mb-8 text-white">
                  I'm always interested in hearing about new opportunities, collaborations, or just chatting about technology and AI!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <motion.a
                    href="mailto:anilreddysbs@gmail.com"
                    className="flex flex-col items-center gap-3 p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Mail className="w-8 h-8" />
                    <div className="text-center">
                      <p className="font-semibold mb-1">Email</p>
                      <p className="text-sm text-gray-200">anilreddysbs@gmail.com</p>
                    </div>
                  </motion.a>

                  <motion.a
                    href="tel:+919390633141"
                    className="flex flex-col items-center gap-3 p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Phone className="w-8 h-8" />
                    <div className="text-center">
                      <p className="font-semibold mb-1">Phone</p>
                      <p className="text-sm text-gray-200">+91 9390633141</p>
                    </div>
                  </motion.a>

                  <motion.div
                    className="flex flex-col items-center gap-3 p-6 bg-white/10 rounded-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    <MapPin className="w-8 h-8" />
                    <div className="text-center">
                      <p className="font-semibold mb-1">Location</p>
                      <p className="text-sm text-gray-200">Hyderabad, India</p>
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-blue-900 hover:bg-gray-100"
                  >
                    <a
                      href="https://www.linkedin.com/in/anil-reddy-sabbella9/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white hover:bg-white/10"
                  >
                    <a
                      href="https://github.com/anilreddysbs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      GitHub
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white hover:bg-white/10"
                  >
                    <a
                      href="https://youtube.com/@AISimplifiedLab"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Youtube className="w-5 h-5 mr-2" />
                      YouTube
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <motion.div
              className="mt-12 text-center text-gray-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-sm">
                © 2026 Sabbella Bhagya Sai Anil Reddy. All rights reserved.
              </p>
              <p className="text-xs mt-2">
                Built with React, Tailwind CSS, and Motion
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
