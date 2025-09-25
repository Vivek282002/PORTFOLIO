import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
     {
      title: "Wanderlust – Full Stack Web App (Airbnb Clone)",
      description: "Developed a property listing and booking platform with authentication, Mapbox integration for locations, and Cloudinary for image storage, built using Node.js, Express, MongoDB, and EJS.",
      image: "/screenshots/home.png",
      technologies: ["Node.js", "Express", "Bootsrap", "MongoDB", "MapBox", "Cloudinary"],
      liveDemo: "https://wanderlust-rkzn.onrender.com/",
      github: "https://github.com/Vivek282002/WanderLust",
      featured: true
    },
    {
      title: "Agency.AI",
      description: "A modern marketing agency landing page with dark mode, showcasing digital transformation services. Features smooth animations and professional design with contact form integration.",
      image: "/screenshots/Agencyai.png",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Web3Forms", "Dark Mode"],
      liveDemo: "https://agency-opal-xi.vercel.app/",
      github: "https://github.com/Vivek282002/AGENCY",
      featured: false
    },
    {
      title: "SnapServe",
      description: "A comprehensive delivery platform frontend enabling users to order food, groceries, and book rides. Includes shopping cart functionality with cost calculation and responsive design with resuable components.",
      image: "/screenshots/SnapServe.png",
      technologies: ["React", "Bootstrap", "Shopping Cart", "Responsive Design"],
      liveDemo: "https://snap-serve-lrd9.vercel.app/",
      github: "https://github.com/Vivek282002/SnapServe",
      featured: true
    },
    {
      title: "Weather App",
      description: "A clean and intuitive weather application using OpenWeather API. Features real-time weather data, beautiful weather card, and location-based forecasts with Material UI components.",
      image: "/screenshots/WeatherApp.png",
      technologies: ["React", "Material UI", "OpenWeather API", "Weather Data"],
      liveDemo: "https://weather-app-seven-lovat-74.vercel.app/",
      github: "https://github.com/Vivek282002/Weather-App",
      featured: false
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="projects" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            A showcase of my recent work and technical capabilities
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              <motion.div
                className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                  <div className="relative group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground">
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>

              <motion.div
                className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                    {project.title}
                  </h3>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-primary/30"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="border-primary/30 hover:border-primary hover:bg-primary/10"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary/30 hover:border-primary hover:bg-primary/10"
          >
            <a
              href="https://github.com/Vivek282002"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Github className="h-5 w-5" />
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}