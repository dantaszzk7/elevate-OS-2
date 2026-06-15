import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Compass, Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const { login } = useDatabase();
  const [email, setEmail] = useState('demo@elevateops.com');
  const [password, setPassword] = useState('elevate123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    
    setIsLoading(true);
    setError('');

    // Simulate short network delay for premium visual satisfaction
    setTimeout(() => {
      try {
        login(email, password);
      } catch (err) {
        setError('Falha na autenticação. Verifique suas credenciais.');
      } finally {
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div id="login_screen" className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      {/* Background Orbs */}
      <div className="absolute top-[-30%] left-[-20%] w-[80%] h-[80%] rounded-full bg-blue-900/10 blur-[120px]" />
      <div className="absolute bottom-[-30%] right-[-20%] w-[80%] h-[80%] rounded-full bg-indigo-900/10 blur-[120px]" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md bg-slate-900/80 border border-slate-800 backdrop-blur-xl p-8 rounded-2xl shadow-2xl z-10"
      >
        {/* Brand Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-600/10 p-3 rounded-xl border border-blue-500/20 flex items-center justify-center">
            <Compass className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        {/* Catchy Titles */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
            Elevate OS
          </h2>
          <p className="text-slate-400 text-sm">
            O painel operacional definitivo para sua agência digital escalável
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg text-center"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
              E-mail de Acesso
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="exemplo@elevate.com"
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 text-white pl-10 pr-4 py-3 rounded-xl text-sm transition-all outline-none"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                Senha Segura
              </label>
              <span className="text-xs text-blue-500 hover:underline cursor-pointer">
                Esqueceu a senha?
              </span>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 text-white pl-10 pr-10 py-3 rounded-xl text-sm transition-all outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 hover:-translate-y-0.5 transition-all outline-none flex items-center justify-center group"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
            ) : (
              <>
                Entrar no Painel
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Demo mode hint */}
        <div className="mt-8 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500">
          <p className="mb-2 font-mono">Modo de Avaliação Ativo</p>
          <p>Você pode acessar instantaneamente com as credenciais já preenchidas acima para conhecer todos os CRUDs e Metas.</p>
        </div>
      </motion.div>
    </div>
  );
}
