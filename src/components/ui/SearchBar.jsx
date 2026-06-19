import { motion } from 'framer-motion';

export default function SearchBar({ value, onChange, placeholder = 'Search pets by name or breed...' }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="form-control form-control-lg ps-5 rounded-pill glass border-0 shadow-sm py-3"
        aria-label="Search pets"
      />
    </motion.div>
  );
}
