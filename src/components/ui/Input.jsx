export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{label}</label>}
      <input 
        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300 backdrop-blur-md shadow-inner"
        {...props}
      />
    </div>
  );
}