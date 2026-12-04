import { Document } from "mongoose";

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