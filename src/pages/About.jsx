import { motion } from 'framer-motion';
import { STATS } from '../utils/constants';
import StatCard from '../components/about/StatCard';

export default function About() {
  return (
    <div className="page-wrapper">
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-paw-brown dark:text-stone-100">
              About PawFinder
            </h1>
            <p className="text-lg text-stone-600 dark:text-stone-300 mt-4">
              A nonprofit platform dedicated to connecting rescue animals with loving forever homes.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80"
                alt="Shelter volunteers with pets"
                className="rounded-3xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl font-bold text-paw-brown dark:text-orange-100 mb-4">
                Our Story
              </h2>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-4">
                Founded in 2014, PawFinder began as a small volunteer group at a local animal shelter.
                Today we partner with 42 shelters nationwide, having facilitated over 2,800 successful
                adoptions.
              </p>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                We believe every pet deserves a second chance. Our platform makes adoption transparent,
                accessible, and joyful — for both pets and families.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-orange-50/50 dark:bg-stone-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-paw-brown dark:text-orange-100">
              Our Mission
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto mt-3">
              To end pet homelessness by building the most trusted, compassionate adoption platform
              in the world.
            </p>
          </motion.div>

          <div className="row g-4">
            {[
              {
                icon: 'bi-heart',
                title: 'Compassion First',
                desc: 'Every decision puts animal welfare at the center.',
              },
              {
                icon: 'bi-people',
                title: 'Community Driven',
                desc: 'Shelters, volunteers, and adopters united for change.',
              },
              {
                icon: 'bi-globe',
                title: 'Nationwide Impact',
                desc: 'Growing network of partners across the United States.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="col-md-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="glass-card p-6 text-center h-100">
                  <i className={`bi ${item.icon} text-4xl text-orange-500`} />
                  <h3 className="font-display font-bold mt-3">{item.title}</h3>
                  <p className="text-stone-500 text-sm mt-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-center text-paw-brown dark:text-orange-100 mb-10">
          Our Impact
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              index={i}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
