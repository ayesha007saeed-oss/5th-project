import { motion } from 'framer-motion';

export default function Card({ title, description, children, className = '' }) {
  return (
    <motion.div 
      whileHover={{ y: -4, borderBorder: 'rgba(255,255,255,0.2)' }}
      className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl hover:shadow-cyan-500/5 transition-all duration-300 ${className}`}
    >
      {title && <h3 className="text-lg font-bold text-white tracking-wide mb-1">{title}</h3>}
      {description && <p className="text-gray-400 text-xs mb-4 leading-relaxed">{description}</p>}
      <div>{children}</div>
    </motion.div>
  );
}