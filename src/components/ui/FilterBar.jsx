import { motion } from 'framer-motion';
import { FILTER_OPTIONS } from '../../utils/constants';

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {FILTER_OPTIONS.map((option, i) => (
        <motion.button
          key={option.id}
          type="button"
          onClick={() => onFilterChange(option.id)}
          className={`px-4 py-2 rounded-pill text-sm font-semibold transition-all ${
            activeFilter === option.id
              ? 'gradient-orange text-white shadow-md'
              : 'glass text-stone-600 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-700'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          {option.label}
        </motion.button>
      ))}
    </div>
  );
}
