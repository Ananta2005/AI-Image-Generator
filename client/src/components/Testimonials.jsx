import React from 'react'
import { motion } from 'framer-motion'
import profile_img_1 from '../assets/profile_1.jpg'
import profile_img_2 from '../assets/profile_2.jpg'
import profile_img_3 from '../assets/profile_3.jpg'
import star_rating from '../assets/star_rating.png'

const testimonalsData = [
    {
        image:profile_img_1,
        name: 'Donald Jackman',
        role: 'Graphic Designer',
        stars:5,
        text:`I've been using bg.removal for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.`
    },

    {
        image:profile_img_2,
        name:'Richard Nelson',
        role:'Content Creater',
        stars:4,
        text:`I've been using bg.removal for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.`
    },
    {
        image:profile_img_3,
        name: 'Farie Chan',
        role: 'Thumbail Designer',
        stars:4,
        text:`I've been using bg.removal for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.`
    }
];


const Testimonials = () => {
  return (
    <motion.div className='flex flex-col items-center justify-center my-20 py-12'
    initial={{opacity: 0.2, y:100}}
    transition={{duration: 1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{ once: true}}
    >

        <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer testimonials</h1>
        <p className='text-gray-500 mb-12'>What Our Users Are Saying</p>

        <div className='flex flex-wrap gap-6'>
            {testimonalsData.map((testimonial, index) => (
                <div key={index} className='bg-white/20 p-12 rounded-lg shadow-md order w-80 m-auto cursor-pointer hover:scale-[1.02] transition-all'>
                    <div className='flex flex-col items-center'>
                        <img src={testimonial.image} alt='' className='rounded-full w-14' />
                        <h2 className='text-xl font-semibold mt-3'>{testimonial.name}</h2>
                        <p className='text-gray-500 mb-4'>{testimonial.role}</p>
                        <div className='flex mb-4'>
                            {Array(testimonial.stars).fill().map((item, index) => (
                                <img key={index} src={star_rating} alt='' className='w-5 h-5'/>
                            ))}
                        </div>
                        <p className='text-center text-sm text-gray-600'>{testimonial.text}</p>
                    </div>
                </div>
            ))}
        </div>

    </motion.div>
  )
}

export default Testimonials