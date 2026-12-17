

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

const userSchema = new mongoose.Schema(
{
    userName: {
      type: String,
      required: true,
      unique: [true, "username already exist"],
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: [true, "Account already exist with this email"],
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    refreshToken: {
      type: String
    }
  },
  {
    timestamps: true,
  }
);

// hash password before saving 
userSchema.pre("save", async function(){

  if(!this.isModified("password")) return

  this.password = await bcrypt.hash(this.password, 10)

})

// check password
userSchema.methods.isPasswordCorrect = async function(password){
  return await bcrypt.compare(password, this.password);

}

// Generate Access Token
userSchema.methods.generateAccessToken = function(){
   
  return jwt.sign({
    _id: this._id,
    email: this.email,
    userName: this.userName
  },
  process.env.ACCESS_TOKEN_SECRET,
  {expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
)
}

// Generate Refress Token

userSchema.methods.generateRefreshToken = function(){
   
  return jwt.sign({
    _id: this._id,
    email: this.email,
    userName: this.userName
  },
  process.env.REFRESH_TOKEN_SECRET,
  {expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
)
}

export const User = mongoose.model("User", userSchema);
