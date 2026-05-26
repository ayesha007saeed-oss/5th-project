import { motion } from 'framer-motion';

// Bilkul sahi target paths check keys
import Input from './components/ui/Input';
import Button from './components/ui/Button';

// Baaki aapka purana sign-up component form logic bilkul wese hi chalega...

export default function Register({ onRegisterSuccess, switchToLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#040406] relative overflow-hidden px-4">
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md p-8 bg-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent glow-text-purple">
            Register Account
          </h2>
          <p className="text-gray-400 mt-2 text-xs uppercase tracking-widest">Join Command Interface</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onRegisterSuccess(); }} className="space-y-5">
          <Input label="Full Identity Name" type="text" placeholder="Ayesha Saeed" required />
          <Input label="Email Address" type="email" placeholder="name@domain.com" required />
          <Input label="Create Master Password" type="password" placeholder="••••••••" required />
          <Button type="submit" variant="secondary" className="w-full py-3.5 mt-2">Initialize Register</Button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-xs tracking-wide">
          Already registered?{' '}
          <button onClick={switchToLogin} className="text-purple-400 font-semibold hover:underline bg-transparent border-none cursor-pointer">
            Sign In Instead
          </button>
        </p>
      </motion.div>
    </div>
  );
}