import  { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { login, setShowLogin, fetchCredits } from '../Slice/userSlice';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import user from '../assets/user_Icon.png';
import email from '../assets/email.png';
import lock from '../assets/lock_icon.png';
import cross from '../assets/cross_Icon.png';

export const backendUrl = import.meta.env.VITE_BACKEND_URL

const Login = () => {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
    const [isLogin, setIsLogin] = useState(true);
    const showLogin = useSelector((state) => state.user.showLogin);

    // React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            console.log("Form Data:", data); // Debugging

            if (isLogin) {
                const { email, password } = data;

                const { data: responseData } = await axios.post(`${backendUrl}/api/user/login`, { email, password })

                if (responseData.success) 
                {
                    
                    
                    // setTimeout(()=>{
                    //     localStorage.setItem('token',responseData.token );
                    //     window.location.reload()
                    // },3000)
                    localStorage.setItem('token',responseData.token );
                    localStorage.setItem('user', JSON.stringify(responseData.user));

                    dispatch(login(responseData.user));
                    dispatch(setShowLogin(false));
                } 
                else 
                {
                    toast.error(responseData.message); 
                }
            } 
            else 
            {
                const { name, email, password } = data;

                const { data: responseData } = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });

                if (responseData.success) {
                    
                    console.log("runn")

                    localStorage.setItem('token', responseData.token);

                    localStorage.setItem('user', JSON.stringify(responseData.user));

                    dispatch(login(responseData.user));
                    dispatch(setShowLogin(false));
                } else {
                    toast.error(responseData.message); // Show error from backend
                }
            }
        } catch (error) {
            toast.error(error.message); // Handle errors during the request
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCredits());
        }
    }, [isAuthenticated, dispatch]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showLogin]);

    const closeModal = () => {
        dispatch(setShowLogin(false));
    };

    if (!showLogin) return null;

    return (
        <motion.div
            className='fixed absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <form
                onSubmit={handleSubmit(onSubmit)} // Use react-hook-form's handleSubmit here
                className='relative bg-white p-10 rounded-xl text-slate-500'
            >
                <h1 className='text-center text-2xl text-neutral-700 font-medium'>
                    {isLogin ? 'Login' : 'Create Account'}
                </h1>
                <p className='text-sm'>Welcome back! Please sign in to continue</p>

                {!isAuthenticated && !isLogin && (
                    <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                        <img src={user} alt='' />
                        <input
                            className={errors.fullName ? 'border-red-500' : 'outline-none text-sm'}
                            type='text'
                            placeholder='Full Name'
                            autoComplete='current-name'
                            {...register('name', {
                                required: true,
                                minLength: { value: 3, message: 'Min Length atleast 3' },
                                maxLength: { value: 10, message: 'Max Length atmost 10' },
                            })}
                        />
                        {errors.fullName && <p className='text-red-500'>{errors.fullName.message}</p>}
                    </div>
                )}

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                    <img src={email} alt='' />
                    <input
                        className={errors.email ? 'border-red-500' : 'outline-none text-sm'}
                        type='email'
                        placeholder='Email id'
                        autoComplete='email'
                        {...register('email', {
                            required: true,
                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
                        })}
                    />
                    {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
                </div>

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                    <img src={lock} alt='' />
                    <input
                        className={errors.password ? 'border-red-500' : 'outline-none text-sm'}
                        type='password'
                        placeholder='Password'
                        autoComplete='current-password'
                        {...register('password', {
                            required: true,
                            minLength: { value: 3, message: 'Min Length atleast 3' },
                            maxLength: { value: 10, message: 'Max Length atmost 10' },
                        })}
                    />
                    {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                </div>

                <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password?</p>
                <button className='bg-blue-600 w-full text-white py-2 rounded-full'>
                    {isLogin ? 'Login' : 'Create Account'}
                </button>

                {isLogin ? (
                    <p className='mt-5 text-center'>
                        {"Don't have an account? "}
                        <span className='text-blue-600 cursor-pointer' onClick={() => setIsLogin(!isLogin)}>
                            Sign up
                        </span>
                    </p>
                ) : (
                    <p className='mt-5 text-center'>
                        Already have an account?{' '}
                        <span className='text-blue-600 cursor-pointer' onClick={() => setIsLogin(!isLogin)}>
                            Login
                        </span>
                    </p>
                )}

                <img
                    src={cross}
                    alt=''
                    className='absolute top-5 right-5 cursor-pointer'
                    onClick={closeModal}
                />
            </form>
        </motion.div>
    );
};

export default Login;
