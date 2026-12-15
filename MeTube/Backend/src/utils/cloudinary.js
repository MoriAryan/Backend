import {v2 as cloudinary} from "cloudinary"
import fs from "fs"


cloudinary.config({ 
        cloud_name: process.env.CLOUDINAY_CLOUD_NAME, 
        api_key: process.env.CLOUDINAY_API_KEY, 
        api_secret: process.env.CLOUDINAY_API_SECRET
    });

    const uploadOnCloudinary = async (localFilePath)=> {
        try {
            if(!localFilePath) return null

            const response = await cloudinary.uploader.upload(localFilePath, {
                resource_type: "auto"
            })
            // file has been uploaded successfully

            fs.unlinkSync(localFilePath)

            // can use this for checking status in bw or while testing
            // console.log("File is Uploaded on cloudinary: ", response.url);
            return response;
        } catch (error) {
            fs.unlinkSync(localFilePath)
            // remove the locally saved temp file as the upload operation failed
            return null;
        }
    }

export {uploadOnCloudinary}