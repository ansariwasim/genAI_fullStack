
import mongoose from 'mongoose'
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const registerUser = asyncHandler( async(req, res)=>{
  
    const{userName, email, password} = req.body;

    if([userName, email, password].some((field)=> !field && !field?.trim() )){
        
        throw new ApiError(400, "All field are required")
    }

    const userAlreadyExist = await User.findOne({
        $or: [{userName}, {email}]
    })
    
    if(userAlreadyExist){
        throw new ApiError(400, "User Already exist")
    }

    const user = await User.create({
        userName,
        email,
        password
    })

    const userRegister = await User.findById(user._id).select("-password -refreshToken")

    if(!userRegister){
        throw new ApiError(400, "something went wrong while register user")
    }

    return res.status(201).json(new ApiResponse(201, {userRegister}, "User registed successfully"))
})

export {registerUser}