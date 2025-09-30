import express from 'express'
import { generateImage } from '../controller/imageController.js'
import { uncropImage } from '../controller/uncropController.js'
import userAuth from '../middleware/auth.js'
import multer from 'multer'

const imageRouter = express.Router()
const upload = multer()

imageRouter.post('/generate-image', userAuth, generateImage)
imageRouter.post('/uncrop', userAuth, upload.single('image'), uncropImage)

export default imageRouter