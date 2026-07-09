import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';
import Checkbox from './ui/Checkbox';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle } from '../lib/googleAuth';

export default function SignInForm() {
  const navigate = useNavigate();
  const { signIn, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    const { error } = await signIn(email, password);

    if (error) {
      setErrors({ general: error.message || 'Invalid email or password' });
      setIsLoading(false);
      return;
    }

    navigate('/dashboard');
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle('Flowspace');
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4 animate-pulse" />
        <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full animate-pulse" />
        <div className="space-y-4 mt-8">
          <div className="h-12 bg-neutral-200 dark:bg-neutral-800 rounded-xl animate-pulse" />
          <div className="h-12 bg-neutral-200 dark:bg-neutral-800 rounded-xl animate-pulse" />
        </div>
        <div className="h-12 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse mt-6" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
    >
      <div className="text-center mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          Welcome Back
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Sign in to continue to your workspace
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {errors.general && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border-2 border-orange-300 dark:border-orange-700 text-sm text-orange-600 dark:text-orange-400"
            role="alert"
            aria-live="polite"
          >
            {errors.general}
          </motion.div>
        )}

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          accentColor="mustard"
          autoComplete="email"
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          accentColor="mustard"
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link
            to="/forgot-password"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#F4C430] dark:hover:text-[#F4C430] transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" loading={isLoading} icon={<ArrowRight size={18} strokeWidth={2} />}>
          Sign In
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-neutral-200 dark:border-neutral-700" />
        </div>
        <div className="relative flex justify-center text-xs font-mono uppercase tracking-wider">
          <span className="px-4 bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400">
            or continue with
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleSignIn}
          icon={
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          }
        >
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {}}
          icon={<Github size={18} strokeWidth={1.5} />}
        >
          GitHub
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">
        Don't have an account?{' '}
        <Link
          to="/signup"
          className="font-medium text-[#F4C430] hover:text-[#D4A820] transition-colors"
        >
          Sign up
        </Link>
      </p>
    </motion.div>
  );
}