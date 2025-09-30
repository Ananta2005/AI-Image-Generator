import React from 'react'
import { useNavigate } from 'react-router-dom'


const services = [
    {
        name: "Uncrop",
        route: "/uncrop",
        description: "Extend or crop image borders intelligently.",
        bg: '../assets/uncrop.jpg',
    },

    {
        name: "Cleanup",
        route: "/cleanup",
        description: "Remove unwanted objects from images.",
        bg: '../assets/cleanup.jpg',
    },

    {
        name: "Image Upscalling",
        route: "/image-upscaling",
        description: "Enhnace resolution with AI.",
        bg: '../assets/upscaling.jpg',
    },

    {
        name: "Product Photography",
        route: "/product-photography",
        description: "Erase background in one click.",
        bg: "../assets/product.png",
    },

    {
        name: "Remove Background",
        route: "/remove-background",
        description: "Erase background in one click.",
        bg: '../assets/remove-bg.png',
    },

    {
        name: "Remove Text",
        route: "/remove-text",
        description: "Erase unwanted text from your image.",
        bg: '../assets/remove-text.jpg',
    },

    {
        name: "Replace Background",
        route: "/replace-background",
        description: "Swap the background with anything you want.",
        bg: '../assets/replace-bg.jpg',
    },
]

const OtherServices = () => {
    const navigate = useNavigate()

  return (
    <div className='my-12 px-4 text-center'>
        <h2 className='text-2xl font-semibold mb-6'>Other Services</h2>

        <div className='flex overflow-x-auto space-x-6 pb-4 scrollbar-hide'>
            {services.map((service, index) => (
                <div key={index} className='relative min-w-[200px] h-44 perspective' onClick={() => navigate(service.route)}>
                    <div className='relative w-full h-full transition-transform duration-700 transform-style-preserve-3d hover:rotate-y-180 cursor-pointer'>
                         <div className='absolute w-full h-full backface-hidden rounded-xl bg-cover shadow-lg'  style={{ backgroundImage: `url(${service.bg})` }}>
                             <div className='bg-black/40 w-full h-full flex items-center justify-center rounded-xl text-white text-lg font-semibold'>
                                {service.name}
                             </div>
                         </div>
                         <div className='absolute w-full h-full backface-hidden rotate-y-180 rounded-xl bg-gray-100 shadow-lg flex items-center justify-center p-4 text-gray-700 text-sm font-medium'>
                            {service.description}
                         </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default OtherServices