
import mongoose from "mongoose";

const blacklistTokenSchema = new mongoose.Schema({

    token: {
        type: String,
        required: [true, "token is required to be added in black list"]
    }
},
{
    timestamps: true
}
)

export const TokenBlackList = mongoose.model("TokenBlackList", blacklistTokenSchema)
