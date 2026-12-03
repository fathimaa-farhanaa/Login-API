import type { IUser, IUserDocument } from "../model/User";
import { UserModel } from "../model/User";


export interface IUserRepository{
    findByEmail(email: string): Promise<IUser | null>
}

export class UserRepository implements IUserRepository{
    async findByEmail(email: string): Promise<IUser | null> {
        const user = await UserModel.findOne({email:email.toLowerCase()})
        return user ? this.toModel(user) : null; 
    }

    private toModel(user: IUserDocument): IUser{
        return {
            id: user._id,
            email: user.email,
            passwordHash: user.passwordHash,
            createdAt: user.createdAt
        }
    }
}