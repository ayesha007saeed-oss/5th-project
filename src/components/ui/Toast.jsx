import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

export default function Toast({ show, message, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="fixed bottom-6 right-6 flex items-center gap-3 bg-black/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] backdrop-blur-xl rounded-xl px-5 py-4 z-50"
        >
          <CheckCircle className="text-cyan-400 w-5 h-5 animate-pulse" />
          <p className="text-sm font-medium text-gray-200 tracking-wide">{message}</p>
          <button onClick={onClose} className="text-gray-500 hover:text-white ml-3 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}