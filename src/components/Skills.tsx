import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        "React", "JavaScript", "TypeScript(basics)", "HTML5", "CSS3", 
        "Tailwind CSS", "Bootstrap", "Material UI", "ShadCn", "Framer Motion(basics)"
      ],
      color: "bg-blue-500/10 text-blue-500 border-blue-500/30"
    },
    {
      title: "Backend Development",
      skills: [
        "Node", "Express", "MySql", "MongoDB", "REST APIs", "Authentication", "Authorization"
      ],
      color: "bg-blue-500/10 text-blue-500 border-blue-500/30"
    },
    {
      title: "State Management & Tools",
      skills: [
        "Redux", "Git", "Version Control", "Responsive Design", 
        "Web APIs"
      ],
      color: "bg-green-500/10 text-green-500 border-green-500/30"
    },
    {
      title: "Integration & Forms",
      skills: [
        "MapBox", "Cloudinary", "Web3Forms", "OpenWeather API", "Dark Mode Implementation",
        "Component Libraries"
      ],
      color: "bg-purple-500/10 text-purple-500 border-purple-500/30"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group"
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6 text-center">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: skillIndex * 0.05 
                        }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Badge 
                          variant="secondary" 
                          className={`${category.color} hover:shadow-sm transition-all duration-200`}
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="max-w-4xl mx-auto p-8 border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-0">
              <h3 className="text-2xl font-semibold mb-4">What I Bring</h3>
              <p className="text-foreground/80 text-lg leading-relaxed">
                With a strong foundation in modern web development technologies and a passion for 
                creating exceptional user experiences, I'm ready to contribute to innovative projects 
                and grow as a professional developer in a dynamic team environment.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}