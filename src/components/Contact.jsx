import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-transparent">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6">Let's build something.</h2>
          <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto mb-16">
            Currently open for new opportunities. Whether you have a question or just want to say hi, 
            I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {[
            { icon: Mail, label: 'Email', value: 'surudmahajan61@gmail.com', href: 'mailto:surudmahajan61@gmail.com' },
            { icon: FiLinkedin, label: 'LinkedIn', value: '/in/surud-mahajan', href: 'https://linkedin.com/in/surud-mahajan' },
            { icon: FiGithub, label: 'GitHub', value: '@Surudmahajan', href: 'https://github.com/Surudmahajan' },
            { icon: MapPin, label: 'Location', value: 'Mumbai, India', href: null },
          ].map((item, idx) => {
            const Wrapper = item.href ? 'a' : 'div';
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Wrapper
                  href={item.href}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 h-full ${item.href ? 'hover:border-white/20 hover:bg-white/[0.02] transition-colors cursor-pointer' : ''}`}
                >
                  <item.icon size={24} className="text-gray-400 mb-4" />
                  <h3 className="text-sm font-medium text-white mb-1">{item.label}</h3>
                  <p className="text-xs text-gray-500">{item.value}</p>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
