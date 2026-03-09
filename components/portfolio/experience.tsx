import { Briefcase, GraduationCap, Trophy, Award, Star } from "lucide-react"

const experiences = [
  {
    type: "work",
    period: "2023 - Present",
    title: "Senior Frontend Developer",
    company: "Tech Solutions Inc.",
    description: "Leading frontend development for enterprise applications. Mentoring junior developers and implementing best practices.",
    icon: Briefcase,
  },
  {
    type: "work",
    period: "2021 - 2023",
    title: "Frontend Developer",
    company: "Digital Agency Co.",
    description: "Developed responsive web applications for various clients. Specialized in React and modern CSS frameworks.",
    icon: Briefcase,
  },
  {
    type: "education",
    period: "2017 - 2021",
    title: "Bachelor's in Computer Science",
    company: "University of Technology",
    description: "Focused on software engineering, web technologies, and user interface design. Graduated with honors.",
    icon: GraduationCap,
  },
  {
    type: "work",
    period: "2020 - 2021",
    title: "Junior Frontend Developer",
    company: "Startup Hub",
    description: "Started career building UI components and learning industry best practices. Contributed to multiple successful projects.",
    icon: Briefcase,
  },
]

const certifications = [
  {
    icon: Trophy,
    title: "React Advanced",
    subtitle: "Meta Certified",
  },
  {
    icon: Award,
    title: "JavaScript Expert",
    subtitle: "Udemy Certification",
  },
  {
    icon: Star,
    title: "Best UI Award",
    subtitle: "Design Contest 2024",
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Experience & Education</h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto" />
        </div>
        
        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mb-16">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-cyan-500/50 hidden md:block" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={`${exp.title}-${index}`}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                  <div className="bg-[#16161d] border border-[#27272f] rounded-xl p-6 hover:border-cyan-500/50 transition-colors">
                    <span className="inline-block px-3 py-1 text-xs bg-cyan-500/20 text-cyan-500 rounded-full mb-3">
                      {exp.period}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-1">{exp.title}</h3>
                    <p className="text-cyan-500 text-sm mb-2">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
                
                {/* Icon */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-[#16161d] border-2 border-cyan-500 rounded-full items-center justify-center hidden md:flex">
                  <exp.icon className="w-5 h-5 text-cyan-500" />
                </div>
                
                {/* Empty space for other side */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Certifications & Awards */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground mb-8 text-center">Certifications & Awards</h3>
          
          <div className="grid sm:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col items-center text-center p-4"
              >
                <cert.icon className="w-12 h-12 text-yellow-500 mb-3" />
                <h4 className="font-semibold text-foreground mb-1">{cert.title}</h4>
                <p className="text-sm text-muted-foreground">{cert.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
