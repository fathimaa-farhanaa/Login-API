import mongoose, {Schema} from "mongoose";
import { IUserDocument } from "./interfaces/User";

export const UserSchema: Schema<IUserDocument> = new Schema<IUserDocument>(
    {
        _id: {type: String, required: true},
        email: {type: String, required: true, unique: true},
        passwordHash: {type: String, required: true},
        createdAt: {type: Date, default: Date.now}
    }
)

export const UserModel = mongoose.model<IUserDocument>("User",UserSchema);


