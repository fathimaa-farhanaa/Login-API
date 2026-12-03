import mongoose, {Document, Schema} from "mongoose";

export interface IUser{
    id: string;
    email: string,
    passwordHash: string,
    createdAt: Date
}

export interface IUserDocument extends Document<string>{
    _id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
}

export const UserSchema: Schema<IUserDocument> = new Schema<IUserDocument>(
    {
        _id: {type: String, required: true},
        email: {type: String, required: true, unique: true},
        passwordHash: {type: String, required: true},
        createdAt: {type: Date, default: Date.now}
    }
)

export const UserModel = mongoose.model<IUserDocument>("User",UserSchema);


