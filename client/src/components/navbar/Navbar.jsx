import React, { useEffect } from 'react'
import{ useSelector, useDispatch } from 'react-redux'
import { fetchCredits, login, logout, setShowLogin } from '../../Slice/userSlice'
import download from '../../../src/assets/download.jpg'
import star from '../../assets/star.jpg'
import userIcon from '../../assets/user.jpg'
// import './Navbar.css'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user)
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
  const showLogin = useSelector((state) => state.user.showLogin)
  const credit = useSelector((state) => state.user.credit)
  const navigate = useNavigate()

  // console.log("User: ", user, "Authenticated:", isAuthenticated)
  useEffect(() => {
    if(isAuthenticated)
    {
      dispatch(fetchCredits())
    }
  }, [isAuthenticated, dispatch])

  return (
    <div className='flex items-center justify-between py-4'>
        <Link to='/'>
            <img src={download} alt='' className='w-28 sm:w-32 lg:w-40'/>
        </Link>

        <div>
          {isAuthenticated ? (
            <div className='flex items-center gap-2 sm:gap-3'>
              <button onClick={() => navigate('/buy')} className='flex items-center gap-2 bg-amber-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded full hover:scale-105 transition-all duration-700'>
                <img className='w-5' src={star} alt='' />
                <p className='text-xs sm:text-sm font-medium text-gray-600'>Credits left : {credit}</p>
              </button>
              <p>Welcome, {user.name}</p>

              <div className='relative group'>
                <img src={userIcon} className='w-10 drop-shadow' alt='' />
                <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12" onClick={() => dispatch(logout())}>
                        <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm'>
                          <li className='py-1 px-2 cursor-pointer pr-1'>Logout</li>
                        </ul>
                </div>
              </div>

            </div>

          ) : (

            <div className='flex items-center gap-2 sm:gap-5'>
              <p className='cursor-pointer' onClick={() => navigate('/buy')}>Pricing</p>
              <button className= 'cursor-pointer bg-amber-900 text-amber-100 px-7 py-2 sm:px-10 text-sm rounded-full' onClick={() => {dispatch(setShowLogin(true)); console.log('showLogin state: ', showLogin);}}>Login</button>
            </div>
          )}
        </div>

    </div>


  )
}

export default Navbar