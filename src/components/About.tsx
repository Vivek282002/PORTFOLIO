import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, GraduationCap, Calendar } from "lucide-react"

export function About() {
  const stats = [
    { icon: GraduationCap, label: "CGPA", value: "8.1/10" },
    { icon: Calendar, label: "Age", value: "22 years" },
    { icon: MapPin, label: "Location", value: "Bangalore" },

  ]

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Recent BTech Computer Science Engineering graduate passionate about full stack development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-0">
                <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
                <div className="space-y-4 text-foreground/80">
                  <p>
                    I'm a recent 2025 BTech Computer Science Engineering graduate passionate about 
                    creating beautiful and functional web applications.
                  </p>
                  <p>
                    Through out my academic journey, I've mastered modern web technologies including 
                    <span className="text-primary font-semibold"> React, JavaScript, Redux,Node,Express,REST APIs</span>, and 
                    various UI frameworks like <span className="text-primary font-semibold"> Material UI</span>.And also worked with  databases like <span className="text-primary font-semibold"> MySQL, MongoDB</span>.
                      I've built multiple projects that showcase my ability to create responsive, user-friendly interfaces.
                  </p>
                  <p>
                    Currently based in <span className="text-primary font-semibold">Bangalore</span>, 
                    I'm actively seeking internship opportunities to apply my skills in a professional 
                    environment and contribute to innovative projects.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                  <CardContent className="p-0">
                    <motion.div
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.8 }}
                      className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4"
                    >
                      <stat.icon className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h4 className="font-semibold text-lg mb-2">{stat.value}</h4>
                    <p className="text-sm text-foreground/60">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}