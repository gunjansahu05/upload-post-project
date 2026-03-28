const ImageKit = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file){

    const result = await imagekit.upload()({


    file: file.buffer.toString("base64"),
    filename: file.originalname

    })
    return result







}
module.exports= uploadFile;