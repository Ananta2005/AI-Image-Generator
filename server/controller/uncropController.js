import axios from 'axios'
import User from '../models/userModel.js'
import FormData from 'form-data'


export const uncropImage = async(req, res) => {
    try
    {
        const userId = req.user.id
        const image = req.file

        if(!image)
            return res.status(400).json({ success: false, message: 'Image is required' })

        const user = await User.findByPk(userId);
        if(!user)
            return res.status(403).json({ success: false, message: 'User not found' })

        if(user.creditBalance <= 0)
            return res.status(403).json({ success: false, message: 'No credit balance' })

        const formData = new FormData()
        formData.append('image_file', image.buffer, image.originalname)
        formData.append('extend_left', '150')
        formData.append('extend_right', '150')
        formData.append('extend_up', '100')
        formData.append('extend_down', '100')

        const config = {
            headers: {
                'x-api-key': process.env.CLIPDROP_API,
                ...formData.getHeaders(),
            },
            responseType: 'arraybuffer'
        }

        try
        {
            const {data} = await axios.post('https://clipdrop-api.co/uncrop/v1', formData, config)

            const base64Image = Buffer.from(data, 'binary').toString('base64')
            const resultImage = `data:image/png;base64, ${base64Image}`

            await user.update({ creditBalance: user.creditBalance-1 })
            await user.reload()

            res.json({ success: true, message: 'Image uncropped', image: resultImage, creditBalance: user.creditBalance })
        }
        catch(axiosError)
        {
            console.log("Clipdrop API error: ", axiosError.response ? axiosError.response.data.toString() : axiosError.message)
            return res.status(500).json({ success: false, message: "Error generating image"})
        }
    }
    catch(error)
    {
        console.error(error.message)
        return res.status(500).json({ success: false, message: error.message })
    }
}