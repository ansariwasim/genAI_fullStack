


import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { TokenBlackList } from "../models/blacklist.model.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    // Get token from cookies or Authorization header
    const token =
      req.cookies?.accessToken ||
       req.headers.authorization?.split(" ")[1];


      

    // Check if token exists
    if (!token) {
      throw new ApiError(401, "Unauthorized request: Token not found");
    }

    // 
    const isTokenBlackListed = await TokenBlackList.findOne({token})

    if(isTokenBlackListed){
     throw new ApiError(401, "token is invalid")
    }

    // Verify token
    const decodedToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    // Find user from decoded token
    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "Invalid access token");
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access token");
  }
});

export { verifyJWT };
