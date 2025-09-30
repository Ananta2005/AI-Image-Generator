import { useEffect, useState } from 'react'
import sample_img_1 from '../../assets/sample_img_1.jpg'  // Static image import
import { motion } from 'framer-motion'
import { generateImage, fetchCredits } from '../../Slice/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Result = () => {

  const [image, setImage] = useState(sample_img_1);  // Default image
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, credit } = useSelector((state) => state.user);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      toast.error('Please log in to generate images');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setIsImageLoaded(false);
    setImage(sample_img_1);  
  
    if (!input.trim()) {
      toast.error("Please enter a prompt");
      setLoading(false)
      return;
    }
  
    try {
      const result = await dispatch(generateImage({ prompt: input })).unwrap();
      console.log("Generated Image URL: ", result);  
  
      if (result.error) {
        console.error("Error in API response:", result.error);
        dispatch(fetchCredits());
        if (credit <= 0) {
          toast.error("No credits left. Please purchase more");
          navigate('/buy');
        }
      } else {
        console.log("Generated Image URL:", result.payload);
  
        setImage(result);  
        setIsImageLoaded(true);
        toast.success("Image generated successfully!");
      }
    } catch (error) {
      console.error("Error generating image:", error);
    } finally {
      setLoading(false);
    }
  };
  
  
  return (
    <motion.form
      onSubmit={onSubmit}
      className="flex flex-col min-h-[90vh] justify-center items-center"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div>
        <div className="relative">
          <img
            src={image}  
            alt="Generated"
            className="max-w-sm rounded"
            onLoad={() => console.log('Image loaded successfully')}
            onError={(e) => console.log('Image load error', e)}
          />
          <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />

        </div>
        <p className={!loading ? 'hidden' : ''}>Loading....</p>
      </div>

      {!isImageLoaded && (
        <div className="flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full">
          <input
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Describe what you want to generate"
            className="flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder-color"
          />
          <button
            type="submit"
            // onClick={() => setIsImageLoaded(true)}
            className="bg-zinc-900 px-10 sm:px-16 py-3 rounded-full"
          >
            Generate
          </button>
        </div>
      )}

      {isImageLoaded && (
        <div className="flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full">
          <p
            onClick={() => {
              setIsImageLoaded(false);
              setInput("")
            }}
            className="bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer"
          >
            Generate Another
          </p>
          <a href={image} download className="bg-zinc-900 px-10 py-3 rounded-full cursor-pointer">
            Download
          </a>
        </div>
      )}
    </motion.form>
  );
};

export default Result;
