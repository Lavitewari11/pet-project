import { motion } from 'framer-motion';

const steps = [
  {
    icon: 'bi-search-heart',
    title: 'Browse Pets',
    desc: 'Explore our verified listings with photos, traits, and shelter details.',
  },
  {
    icon: 'bi-file-earmark-person',
    title: 'Apply to Adopt',
    desc: 'Fill out a simple application. Our team reviews it within 48 hours.',
  },
  {
    icon: 'bi-house-heart',
    title: 'Welcome Home',
    desc: 'Meet your match, complete adoption, and start your forever journey.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-paw-brown dark:text-orange-100">
            How Adoption Works
          </h2>
        </motion.div>

        <div className="row g-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="glass-card p-6 text-center h-100">
                <div className="w-16 h-16 mx-auto rounded-2xl gradient-orange flex items-center justify-center text-white text-2xl mb-4">
                  <i className={`bi ${step.icon}`} />
                </div>
                <span className="text-orange-400 font-bold text-sm">Step {i + 1}</span>
                <h3 className="font-display font-bold text-xl mt-1 text-paw-brown dark:text-orange-100">
                  {step.title}
                </h3>
                <p className="text-stone-500 dark:text-stone-400 mt-2 text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
