import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: "https://github.com/Vivek282002", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/vivek282002/", label: "LinkedIn" },
    { icon: Mail, href: "#contact", label: "Email" },
  ]

  return (
    <footer className="bg-card/50 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
              Portfolio
            </h3>
            <p className="text-foreground/80 mb-4">
              Building beautiful web experiences with modern technologies
            </p>
            <p className="text-sm text-foreground/60">
              BTech CSE Graduate • 8.1 CGPA • Bangalore
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <div className="flex justify-center md:justify-end space-x-6 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-foreground/60">
              Available for full time internship opportunities
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-border/50 mt-8 pt-8 text-center"
        >
          <p className="text-sm text-foreground/60 flex items-center justify-center gap-2">
            &copy; 2025 Built with <span className="text-red-600 ">&hearts;</span>
            using React, TypeScript & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  )
}