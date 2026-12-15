import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { User } from "../models/user.model.js"
import { ApiResponse } from "../utils/apiResponse.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { AlignVerticalDistributeStartIcon } from "lucide-react";
import { addScaleCorrector } from "framer-motion";

const registerUser = asyncHandler( async (req, res)=> {
    
    // 1. get all the user details from the frontend 
    // 2. check the validation - like not empty, email validation
    // 3. check if user already exists: by username, email
    // 4. check for Image, check for avatar
    // 5. upload them to uploadOnCloudinary, avatar
    // 6. create user object - create entry in db
    // 7. remove pw and refresh token field from response
    // 8. check for user creation
    // 9. return response
    
    
    // 1. get all the user details from the frontend 
    
    const {fullName, email, username, password} = req.body
    console.log(`fullName: ${fullName}\nemail: ${email}\nusername: ${username}\npassword: ${password}\n`);
    
    
    
    // 2. check the validation - like not empty, email validation
    
    if(
        [fullName, email, username, password].some((field) => 
            field?.trim() === "")
    ){
        throw new ApiError(400,"All fields are required")
    }
    // if(fullName.trim() === ""){
        //     throw new ApiError(400, "fullname is required")
        // }
        // if(username === ""){
            //     throw new ApiError(400, "username is required")
            // }
            // like this apply on all the fields you want to validate for 
            
            
            
    // 3. check if user already exists: by username, email

    const existedUser = await User.findOne({
        $or: [{username},{email}]
    })

    if (existedUser){
        throw new ApiError(409,"User with email and username already exists")
    }

    // 4. check for Image, check for avatar
    const avatarLocalPath = req.files?.avatar[0].path;
    const coverImageLocalPath = req.files?.coverImage[0].path;

    if(!avatarLocalPath){
        throw new ApiError(400,"Avatar file is required")
    }

    // 5. upload them to uploadOnCloudinary, avatar
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if(!avatar){
        throw new ApiError(400, "Avatar file is required");
    }

    // 6. create user object - create entry in db
    const user = await User.create({
            fullName,
            avatar: avatar.url,
            coverImage: coverImage?.url || "",
            email,
            password,
            username: username.toLowerCase()
        })

    // 7. remove pw and refresh token field from response
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    // 8. check for user creation
    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registering the user");
    }


    // 9. return response
    return res.status(201).json(
        new ApiResponse(200,createdUser,"User registered Successfully")
    )
    


   

})

const loginUser = asyncHandler( async (req,res) => {

    // take the input from the user like username/email and pw 
    // check for validation
    // check if the user mail or username exists or not 
    // if exists then unhash the pw and check if the pw is correct or not
    // if correct then enter the tokens info to the cookies field of the user browser
    // send the success response


    // 1. req body -> data
})





// to just check working and connection
// const registerUser = asyncHandler( async (req, res)=> {
//     res.status(200).json({
//         message: "chai aur code nini"
//     })
// })

export {registerUser}