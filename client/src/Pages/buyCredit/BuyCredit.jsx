import React, {useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import logo from '../../assets/download.jpg'
import { login, setShowLogin } from '../../Slice/userSlice'
import {motion} from 'framer-motion'


const BuyCredit = () => {

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
  const dispatch = useDispatch()
  const [isLogin, setIsLogin] = useState(true)


  const plans = [
    {
      id: 'Basic',
      price: 10,
      credits: 100,
      desc: 'Best for personal use.'
    },
    {
      id: 'Advanced',
      price: 50,
      credits: 500,
      desc: 'Best for business use.'
    },
    {
      id: 'Business',
      price: 250,
      credits: 5000,
      desc: 'Best for enterprise use.'
    },
  ]

  const handleLogin = (data) =>{
    if(isLogin){
      dispatch(login(data))
    }else{
      console.log('creating account ', data)
    }
    dispatch(setShowLogin(false))
  }

  return (
    <motion.div className='min-h-[80vh] text-center pt-14 mb-10'
    initial={{opacity: 0.2, y:100}}
    transition={{duration: 1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{ once: true}}
    >

      <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
      <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>Choose the plan</h1>

      <div className='flex flex-wrap justify-center gap-6 text-left'>
        {plans.map((item, index)=>(
          <div key={index} className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500'>
            <img width={40} src={logo} alt='' />
            <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'>
                <span className='text-3xl font-medium'> ${item.price} </span>/ {item.credits} credits</p>
                <button className='w-full bg-gray-800 text-white mt-8 text-Elinam rounded-md py-2.5 min-w-52'onClick={handleLogin}>{isAuthenticated ? 'Purchase' : 'Get Started'}</button>
          </div>
        ))}
      </div>

    </motion.div>
  )
}

export default BuyCredit