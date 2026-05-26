import { motion } from 'framer-motion';

// Correct path linking
import Input from './components/ui/Input';
import Button from './components/ui/Button';

export default function Login({ onLoginSuccess, switchToRegister }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#040406] relative overflow-hidden px-4">
      {/* Neo-Glow Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md p-8 bg-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent glow-text-cyan">
            Nexe Login
          </h2>
          <p className="text-gray-400 mt-2 text-xs uppercase tracking-widest">Advanced Access Platform</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }} className="space-y-5">
          <Input label="Email Address" type="email" placeholder="nexagent@gmail.com" required />
          <Input label="Secure Password" type="password" placeholder="••••••••" required />
          <Button type="submit" variant="primary" className="w-full py-3.5 mt-2">Authenticate</Button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-xs tracking-wide">
          New to the platform?{' '}
          <button onClick={switchToRegister} className="text-cyan-400 font-semibold hover:underline bg-transparent border-none cursor-pointer">
            Create Account
          </button>
        </p>
      </motion.div>
    </div>
  );
}