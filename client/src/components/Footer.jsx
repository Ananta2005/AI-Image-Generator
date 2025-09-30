import React from 'react'
import logo from '../assets/download.jpg'
import facebook from '../assets/facebook_icon.png'
import instagram from '../assets/instagram_icon.png'
import twitter from '../assets/twitter_icon.png'

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
        <img src={logo} alt='' width={150} />

        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @Phantom.dev | All right reserved.</p>

        <div className='flex gap-2.5'>
            <img src={facebook} alt='' width={35} />
            <img src={instagram} alt='' width={35} />
            <img src={twitter} alt='' width={35} />
        </div>
    </div>
  )
}

export default Footer