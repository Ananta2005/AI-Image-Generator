import React from 'react'
import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import {login, setShowLogin} from '../Slice/userSlice'
import { useNavigate } from 'react-router-dom'
import generate from '../assets/star_generate.png'

const GenerateBtn = () => {

  const dispatch = useDispatch()
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
  const navigate = useNavigate()

  return (
    <motion.div
    initial={{opacity: 0.2, y:100}}
    transition={{duration: 1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{ once: true}}
    >

        <div className='pb-16 text-center'>
            <h1 className='text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6 md:py-16'>See the magic. Try now!</h1>
            <button onClick = {() => {isAuthenticated ? navigate('/result') : dispatch(setShowLogin(true))}} className='inline-flex items-center gap-2 px-12 py-3 rounded-full bg-black text-white m-auto hover:scale-105 transition-all duration-500'>Generate Images
                <img src={generate} alt='' className='h-6' />
            </button>
        </div>
        
    </motion.div>
  )
}

export default GenerateBtn