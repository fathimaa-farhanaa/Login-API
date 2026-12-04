import { TokenPayload } from "../security";

export interface IPasswordHasher{
    hash(password: string): Promise<string>;
    compare(password: string, hash: string): Promise<boolean>;
}  

export interface ITokenService{
    generateToken(payload: TokenPayload): string;
}
