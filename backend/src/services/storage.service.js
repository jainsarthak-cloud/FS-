const ImageKit = require('imagekit')

const storageInstance = new ImageKit({
    privateKey: process.env.IK_PVT_KEY,
    publicKey: process.env.IK_PUB_KEY,
    urlEndpoint: process.env.IK_URL
})

let sendToIk = async (file, fileName) => {
    try {
        let options = {
            file,
            fileName
        }

        return await storageInstance.upload(options)
    } catch (error) {
        console.log("error in upload funtion", error)
        throw error;
    }
}

module.exports = sendToIk