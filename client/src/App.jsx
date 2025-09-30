import React from 'react'
import{ Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Home from './Pages/home/Home'
import Result from './Pages/result/Result'
import Uncrop from './Pages/uncrop/Un_crop'
import BuyCredit from './pages/buyCredit/BuyCredit'
import Navbar from './components/navbar/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'


const App = () => {

  const showLogin = useSelector((state) => state.user.showLogin)

  return (
    <div className="px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-50 to-orange-">

      <ToastContainer position='bottom-right'/>
      <Navbar/>
      {showLogin && <Login />}
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/result' element={<Result/>} />
          <Route path='/buy' element={<BuyCredit/>} />
          <Route path='/unCrop' element={<Uncrop />} />
        </Routes>
        <Footer />
    </div>
  )
}

export default App