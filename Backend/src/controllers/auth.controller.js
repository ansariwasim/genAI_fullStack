import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { TokenBlackList } from "../models/blacklist.model.js";

// generate accessToken and refreshToken
const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wronge while generate Access and refresh token",
    );
  }
};

// register user controller
const registerUser = asyncHandler(async (req, res) => {
  const { userName, email, password } = req.body;

  if ([userName, email, password].some((field) => !field && !field?.trim())) {
    throw new ApiError(400, "All field are required");
  }

  const userAlreadyExist = await User.findOne({
    $or: [{ userName }, { email }],
  });

  if (userAlreadyExist) {
    throw new ApiError(400, "User Already exist");
  }

  const user = await User.create({
    userName,
    email,
    password,
  });

  const userRegister = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  if (!userRegister) {
    throw new ApiError(400, "something went wrong while register user");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, { userRegister }, "User registed successfully"));
});

// login user controller
const logInUser = asyncHandler(async (req, res) => {
  const { userName, email, password } = req.body;

  if (!(userName || email)) {
    throw new ApiError(400, "userName and email are required");
  }

  if (!password) {
    throw new ApiError(400, "Password is required");
  }

  // check the user in database
  const user = await User.findOne({
    $or: [{ userName }, { email }],
  });

  if (!user) {
    throw new ApiError(400, "User dosenot exist and Go back first register");
  }

  // compare the password
  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new ApiError(400, "Invalid user credentail password");
  }

  // generate accessToken and refresh token

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user._id,
  );

  //
  const logInUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  const option = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, option)
    .cookie("refreshToken", refreshToken, option)
    .json(new ApiResponse(200, { user: logInUser }, "User login successFully"));
});


// logout user

const logOutUser = asyncHandler(async (req, res) => {

  const accessToken = req.cookies?.accessToken;
  const refreshToken = req.cookies?.refreshToken;

  if (accessToken) {
    await TokenBlackList.create({ token: accessToken });
  }

  if (refreshToken) {
    await TokenBlackList.create({ token: refreshToken });
  }

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json({
      message: "User logged out successfully",
    });
});


// getMe user
const getMe = asyncHandler(async(req,res)=>{

  const user = await User.findById(req.user._id)

  if(!user){
    throw new ApiError(400, "unauthorized user")
  }

  return res.status(200)
  .json(new ApiResponse(200, {user:{
    email:user.email,userName: user.userName
  }}, "Fetching user successfully"))

})

export { registerUser, logInUser, logOutUser, getMe };
