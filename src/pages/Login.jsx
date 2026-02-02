import React, { useEffect, useState } from 'react';
import SoftBackdrop from '../components/SoftBackdrop';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
    const [state, setState] = useState('login');
    const { isLoggedIn, login, register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (state === 'login') {
            const res = await login(formData.email, formData.password);
            if (res.success) {
                toast.success('Logged in successfully');
            } else {
                toast.error(res.message);
            }
        } else {
            const res = await register(formData.name, formData.email, formData.password);
            if (res.success) {
                toast.success('Registered successfully. Please login.');
                setState('login');
            } else {
                toast.error(res.message);
            }
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            navigate('/');
        }
    }, [isLoggedIn, navigate]);

    return (
        <div className='relative pt-20'>
            <SoftBackdrop />
            <div className='min-h-[80vh] flex items-center justify-center p-4'>
                <form onSubmit={handleSubmit} className='w-full max-w-sm text-center bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-20 shadow-2xl'>
                    <h1 className='text-white text-3xl font-bold'>{state === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
                    <p className='text-zinc-500 text-sm mt-2 mb-8'>{state === 'login' ? 'Enter your details to sign in' : 'Join thousands of creators today'}</p>

                    <div className='space-y-4'>
                        {state !== 'login' && (
                            <div className='flex items-center w-full bg-black/40 border border-white/10 focus-within:border-red-600 h-12 rounded-xl overflow-hidden px-4 gap-3 transition-all'>
                                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' className='text-zinc-500' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                                    <circle cx='12' cy='8' r='5' /> <path d='M20 21a8 8 0 0 0-16 0' />
                                </svg>
                                <input type='text' name='name' placeholder='Full Name' className='w-full bg-transparent text-white placeholder-zinc-600 border-none outline-none text-sm' value={formData.name} onChange={handleChange} required />
                            </div>
                        )}

                        <div className='flex items-center w-full bg-black/40 border border-white/10 focus-within:border-red-600 h-12 rounded-xl overflow-hidden px-4 gap-3 transition-all'>
                            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' className='text-zinc-500' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                                <path d='m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' /> <rect x='2' y='4' width='20' height='16' rx='2' />
                            </svg>
                            <input type='email' name='email' placeholder='Email address' className='w-full bg-transparent text-white placeholder-zinc-600 border-none outline-none text-sm' value={formData.email} onChange={handleChange} required />
                        </div>

                        <div className='flex items-center w-full bg-black/40 border border-white/10 focus-within:border-red-600 h-12 rounded-xl overflow-hidden px-4 gap-3 transition-all'>
                            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' className='text-zinc-500' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                                <rect width='18' height='11' x='3' y='11' rx='2' ry='2' /> <path d='M7 11V7a5 5 0 0 1 10 0v4' />
                            </svg>
                            <input type='password' name='password' placeholder='Password' className='w-full bg-transparent text-white placeholder-zinc-600 border-none outline-none text-sm' value={formData.password} onChange={handleChange} required />
                        </div>
                    </div>

                    <button type='submit' className='mt-8 w-full h-12 rounded-xl text-white bg-red-600 hover:bg-red-700 font-bold transition-all active:scale-95 shadow-lg shadow-red-600/20'>
                        {state === 'login' ? 'Login' : 'Create Account'}
                    </button>

                    <p onClick={() => setState((prev) => (prev === 'login' ? 'register' : 'login'))} className='text-zinc-500 text-sm mt-6 cursor-pointer hover:text-zinc-300 transition-colors'>
                        {state === 'login' ? "Don't have an account?" : 'Already have an account?'}
                        <span className='text-red-600 font-bold ml-1'>Click here</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
