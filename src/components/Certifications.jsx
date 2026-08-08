import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const certifications = [
  { name: "IBM Machine Learning with Python", issuer: "IBM", url: "https://courses.cognitiveclass.ai/certificates/afca9bf05f7d4faf9424d73673712764" },
  { name: "IBM Python 101 for Data Science", issuer: "IBM", url: "https://courses.cognitiveclass.ai/certificates/fe119013b639411d9afe8b8398433b4d" },
  { name: "IBM SQL & Relational Databases", issuer: "IBM", url: "https://courses.cognitiveclass.ai/certificates/7d07d2217b1b4051bcff955d7d50b207" },
  { name: "Google AI Essentials Certificate", issuer: "Google", url: "https://www.coursera.org/account/accomplishments/specialization/LXI2YCGH7BMS" },
  { name: "Generative AI Leader (Professional Certificate)", issuer: "Google", url: "https://www.coursera.org/account/accomplishments/professional-cert/0VA2X52KT11W" },
  { name: "Software Engineering Job Simulation", issuer: "Accenture Nordics", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_PCYSs8XiAssrkTHyo_1752303917197_completion_certificate.pdf" },
  { name: "GenAI Powered Data Analytics", issuer: "Tata", url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_PCYSs8XiAssrkTHyo_1774429664417_completion_certificate.pdf" },
  { name: "JavaScript Full Course", issuer: "GeeksForGeeks", url: "https://media.geeksforgeeks.org/courses/certificates/11768d99f8ec662a78ab03faaf671eed.pdf" },
  { name: "Prompt Engineering For Everyone", issuer: "IBMSkillsNetwork", url: "https://courses.cognitiveclass.ai/certificates/fe119013b639411d9afe8b8398433b4d" }
];

const achievements = [
  { title: "CGPI: 9.81", description: "Consistently maintained top academic performance." },
  { title: "Multiple AI Applications Deployed", description: "Successfully shipped scalable ML/AI models to production." },
  { title: "Remote Industry Internship Experience", description: "Gained real-world experience building robust systems." }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-32 relative bg-transparent">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Achievements.</h2>
          <div className="h-[1px] w-12 bg-white/30 mb-12" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5"
              >
                <h3 className="text-xl font-bold text-white mb-2">{ach.title}</h3>
                <p className="text-gray-400 text-sm font-light">{ach.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-32 mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Certifications.</h2>
          <div className="h-[1px] w-12 bg-white/30" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, idx) => (
            <motion.a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex items-start gap-4 p-5 rounded-xl bg-[#0a0a0a] border border-white/5 hover:border-white/20 transition-all hover:bg-white/[0.02]"
            >
              <div className="mt-1 p-2 rounded-lg bg-white/5 text-gray-400 group-hover:text-white transition-colors">
                <Award size={20} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors leading-tight mb-1">
                  {cert.name}
                </h4>
                <p className="text-xs text-gray-500">{cert.issuer}</p>
              </div>
              <ExternalLink size={14} className="text-gray-600 group-hover:text-white transition-colors mt-1 opacity-0 group-hover:opacity-100" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
