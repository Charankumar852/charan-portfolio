import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const contacts = [
   {
  name: 'Email',
  value: 'Send me an email',
  href: 'https://mail.google.com/mail/?view=cm&fs=1&to=charan852300@gmail.com',
  icon: Mail,
    },
    {
      name: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://www.linkedin.com/in/charan-kumar-kasimkota-301308278/',
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      value: 'Explore my projects',
      href: 'https://github.com/Charankumar852',
      icon: Github,
    },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold tracking-widest text-[var(--accent)] uppercase mb-3">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Let's work <span className="text-[var(--accent)]">together.</span>
          </h2>

          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            I'm open to opportunities in software engineering and full-stack
            development. Feel free to connect with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.name}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-7 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-6">
                  <Icon size={25} className="text-[var(--accent)]" />
                  <ArrowUpRight size={20} className="text-[var(--text-secondary)]" />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {contact.name}
                </h3>

                <p className="text-[var(--text-secondary)] text-sm">
                  {contact.value}
                </p>
              </motion.a>
            );
          })}
        </div>

        <footer className="mt-20 pt-8 border-t border-[var(--border-color)] text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            © {new Date().getFullYear()} Charan Kumar. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;