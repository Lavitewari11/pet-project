import { motion, AnimatePresence } from 'framer-motion';

/** Success popup after form submission */
export default function SuccessModal({ show, title, message, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-[10000] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[10001] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-4 rounded-full gradient-orange flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
              >
                <i className="bi bi-check-lg text-4xl text-white" />
              </motion.div>
              <h3 className="font-display text-2xl font-bold text-paw-brown dark:text-orange-300 mb-2">
                {title}
              </h3>
              <p className="text-stone-600 dark:text-stone-300 mb-6">{message}</p>
              <button type="button" className="btn-paw" onClick={onClose}>
                Got it!
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
