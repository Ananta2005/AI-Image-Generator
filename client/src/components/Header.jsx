import React from 'react'
import { motion } from "framer-motion"
import { useDispatch, useSelector } from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { login, setShowLogin } from '../Slice/userSlice'
import star_down from '../assets/star_down.png'
import star_generate from '../assets/star_generate.png'
import sample_img_1 from '../assets/sample_img_1.jpg'
import sample_img_2 from '../assets/sample_img_2.jpg'
import sample_img_3 from '../assets/sample_img_3.jpg'
import sample_img_4 from '../assets/sample_img_4.jpeg'
import sample_img_5  from '../assets/sample_img_5.jpeg'
import sample_img_6 from '../assets/sample_img_6.jpeg'

const Header = () => {

    const images = [sample_img_1, sample_img_2, sample_img_3, sample_img_4, sample_img_5, sample_img_6]

    const dispatch = useDispatch()
    const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
    const navigate= useNavigate()

  return (
    
        <motion.div className='flex flex-col justify-center items-center text-center my-20'
        initial={{opacity:0.2, y:100}}
        transition={{duration:1}}
        whileInView={{opacity:1, y:0}}
        viewport={{ once:true }}
        >

            <motion.div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500'
            initial={{opacity:0, y:-20}}
            animate={{opacity:1, y:0}}
            transition={{delay:0.2, duration:0.8}}
            >
                <p>Best text to image generator</p>
                <img src={star_down} alt='' />
            </motion.div>


            <motion.h1 className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10 text-center'>
                Turn text to <motion.span className='text-amber-600' 
                initial={{opacity:0}}
                animate={{opacity: 1}}
                transition={{ delay:0.4, duration: 2}} >image</motion.span>, in seconds.
            </motion.h1>


            <motion.p className='text-center max-w-xl mx-auto mt-5'
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.6, duration: 0.8}}
            >
                Unlock your creativity with AI. Transform your ideas into stunning visuals in an instant—simply type, and witness the magic unfold.
            </motion.p>


            <motion.button onClick={() => {isAuthenticated ? navigate('/result') : dispatch(setShowLogin(true)) } } className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full'
            whileHover={{ scale: 1.05}}
            whileTap={{ scale: 0.95}}
            initial={{ opacity:0 }}
            animate={{ opacity: 1}}
            transition={{ default: {duration: 0.5}, opacity: {delay: 0.8, duration: 1}}}>
                Generate Images
                <img className='h-6' src={star_generate} alt='' />
            </motion.button>

           
            <motion.div className='flex flex-wrap justify-center mt-16 gap-3'
            initial={{opacity: 0}}
            animate={{ opacity:1 }}
            transition={{ delay: 1, duration: 1}}
            >
                {images.map((src, index) => (
                    <motion.img key={index} 
                            src={src}
                            
                            width={70}
                            className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10'
                            whileHover={{scale:1.05, duration: 0.1}}
                    />
                ))}
            </motion.div>


            <motion.p className='mt-2 text-neutral-600'
            initial={{ opacity: 0 }}
            animate={{opacity:1}}
            transition={{delay:1.2, duration:0.8}}
            >
                 Generated images from IGen</motion.p>

        </motion.div>
    
  )
}

export default Header