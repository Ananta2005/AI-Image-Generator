import React, { useState } from 'react'
import axios from 'axios'
import {motion} from 'framer-motion'
import {ClipLoader} from 'react-spinners'

const uncrop = () => {

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading]= useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)


  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if(!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    const maxSizeInMB = 5;

    if(!allowedTypes.includes(file.type))
        return setError('Only JPEG, PNG or WEBP images are allowed.')
    if(file.size / 1024 / 1024 > maxSizeInMB)
        return setError('Image size should be less than 5MB.')

    const img = new Image()
    img.onload = () => {
      const resolution = img.width * img.height
      const maxPixels = 10_000_000
      if(resolution > maxPixels)
        console.warn("Warning: This image will be resized to meet the 10MP limit.")

      setImage(file)
      setPreview(URL.createObjectURL(file))
      setResult(null)
      setError(null)
    }
    img.src = URL.createObjectURL(file)
  }


  const resizeImage = (file, maxMegapixels = 10) => {
     return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        const width = img.width
        const height = img.height
        const megapixels = (width * height) / 1_000_000
        if(megapixels <= maxMegapixels)
           return resolve(file)
        
        const scaleFactor = Math.sqrt(maxMegapixels / megapixels)
        const newWidth = Math.floor(width * scaleFactor)
        const newHeight = Math.floor(height * scaleFactor)

        const canvas = document.createElement("canvas")
        canvas.width = newWidth
        canvas.height = newHeight

        const ctx = canvas.getContext("2d")
        ctx.drawImage(img, 0, 0, newWidth, newHeight)

        canvas.toBlob((blob) => {
          if(!blob) return reject("Failed to resize image.")
          const resizedFile = new File([blob], file.name, {type: file.type})
          resolve(resizedFile)
        }, file.type)
      }

      img.onerror = reject
      img.src = URL.createObjectURL(file)
     })
  }


  const handleSubmit = async() => {
    if(!image) return alert("Please upload an image first.")
    setLoading(true)

    const formData = new FormData()
    const resizedImage = await resizeImage(image)
    formData.append('image', resizedImage)

    try
    {
      const backend = import.meta.env.VITE_BACKEND_URL
      const response = await axios.post(`${backend}/api/image/uncrop`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      })
      setResult(response.data.image)
    }
    catch(error)
    {
      console.error("Uncrop failed: ", error.response?.data || error.message)
      setError(error.response?.data?.message || "Uncrop failed. See console for details.")
    }
    finally
    {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setImage(null)
    setPreview(null)
    setResult(null)
    setError(null)
  }

  return (
    <motion.div
        className='max-w-3xl mx-auto p-6 bg-white shadow rounded-md'
        initial={{ opacity: 0, y: 60 }}
        animate= {{ opacity: 1, y: 0}}
        transition={{duration: 0.6}}
    >
       <motion.h1
            className='text-3xl font-bold mb-6 text-center text-gray-800'
            initial={{opacity: 0}}
            animate={{ opacity: 1 }}
            transition={{delay: 0.2}}
        >
          Uncrop Image
        </motion.h1>

        <div className='mb-6'>
           <input type='file'  accept="image/*"  onChange={handleImageChange}  className='w-full text-gray-700 border rounded px-4 py-2 focus:outline-none focus:ring focus:border-blue-300' />

        </div>

        {preview && (
          <motion.div
              className='mb-6'
              initial = {{ opacity: 1, scale: 0.9 }}
              animate= {{ opacity: 1, scale: 1 }}
              transition= {{delay: 0.3, duration: 0.4 }}
          >
             <h2 className='text-xl font-semiblod mb-2'>Preview:</h2>
             <img src={preview} alt="Preview" className='rounded shadow-md max-w-full' />
          </motion.div>
        )}

        <motion.div
            className='flex flex-col sm:flex-row gap-4'
            initial={{ opacity: 0 }}
            animate= {{opacity: 1}}
            transition={{delay: 0.35}}
        >
           <motion.button
             className='w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition duration-200 disabled: opacity-50 flex items-center justify-center'
             onClick={handleSubmit}
             disabled={loading}
             whileTap={{ scale: 0.97 }}
             whileHover={{scale: 1.03}}
             >
                {loading ? <ClipLoader size={20} color="#fff" /> : 'Uncrop Image'}
           </motion.button>

           
           {(preview || result) && (
            <motion.button
              onClick={handleReset}
              className='w-full bg-gray-200 text-gray-800 py-3 rounded hover: bg-gray-300 tranisition duration-200'
              whileTap={{scale: 0.97}}
              whileHover= {{scale: 1.03}}
            >
                Reset
            </motion.button>
           )}
        </motion.div>

        {error && (
          <div className='mt-4 text-red-600 text-sm text-center'>
            {error}
          </div>
        )}


        {result && (
           <motion.div
             className='mt-10 text-center'
             initial={{opacity: 0, y: 50}}
             animate={{opacity: 1, y: 0}}
             transition={{delay: 0.4, duration: 0.6}}
            >
              <h2 className='text-xl font-semiblod mb-4 text-gray-800'>Result: </h2>
              <img src={result} alt="Uncropped Result" className='rounded shadow-md max-w-full mb-4' />

              <a
                href={result}
                download="uncropped.jpg"
                aria-label= "Download uncropped image"
                className='inline-block bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition duration-200'
              > Download Image</a>
           </motion.div>
        )}
    </motion.div>
  )
}

export default uncrop