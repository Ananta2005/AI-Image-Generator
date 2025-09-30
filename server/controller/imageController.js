import axios from "axios"
import User from "../models/userModel.js"
import FormData from "form-data"

export const generateImage = async (req, res) => {
    try {
        const userId = req.user.id
        const { prompt } = req.body

        if(!prompt)
        {
            return res.status(400).json({ success: false, message: 'Missing prompt' })
        }

        const user = await User.findByPk(userId)

        if(!user)
        {
            return res.status(403).json({ success: false, message: 'Missing Details' })
        }

        if(user.creditBalance === 0 || user.creditBalance < 0)
        {
            return res.status(403).json({ success: false, message: 'No credit Balance', creditBalance: user.creditBalance})
        }

        const formData = new FormData()
        formData.append('prompt', prompt)

        const config = {
            headers: {
                'x-api-key': process.env.CLIPDROP_API,
                ...formData.getHeaders(),
            },
            responseType:'arraybuffer',
        }

        try
        {
                const {data} = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, config)

                const base64Image = Buffer.from(data, 'binary').toString('base64')
                const resultImage = `data:image/png;base64,${base64Image}`

                await user.update( { creditBalance: user.creditBalance - 1 } )
                await user.reload()
                res.json({success: true, message: "Image Generated", creditBalance: user.creditBalance, image: resultImage })
        }
        catch(axiosError)
        {
             console.log("Clipdrop API Error:", axiosError.response ? axiosError.response.data.toString() : axiosError.message)
             return res.status(500).json({ success: false, message: "Error generating image." })
        }

    }

    catch(error)
    {
        console.log(error.message)
        res.json({ success: false, message: error.message})
    }
}