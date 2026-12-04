import { IUser } from "../../model/interfaces/User";

export interface IUserRepository{
    findByEmail(email: string): Promise<IUser | null>
}