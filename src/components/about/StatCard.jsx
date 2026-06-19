import { motion } from 'framer-motion';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

export default function StatCard({ label, value, suffix = '', index = 0 }) {
  const { count, ref } = useAnimatedCounter(value, 2000);

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <p className="font-display text-4xl md:text-5xl font-bold text-orange-500">
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-stone-600 dark:text-stone-300 font-medium mt-2">{label}</p>
    </motion.div>
  );
}
