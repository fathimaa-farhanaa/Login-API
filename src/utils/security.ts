import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export interface IPasswordHasher{
    hash(password: string): Promise<string>;
    compare(password: string, hash: string): Promise<boolean>;
}   

export class BcryptPasswordHash implements IPasswordHasher{
    private readonly saltRounds: number;

    constructor(salt: number = 10){
        this.saltRounds = salt
    }

    async hash(password: string): Promise<string>{
        const salt = await bcrypt.genSalt(this.saltRounds)
        return bcrypt.hash(password, salt)
    }

    async compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password,hash)
    }
}

type TokenPayload = {
    id: string;
    email: string;
}

export interface ITokenService{
    generateToken(payload: TokenPayload): string;
}

export class JwtTokenService implements ITokenService{
    private readonly secretKey: string
    private readonly expiresIn: string;

    constructor(
        key: string = process.env.JWT_SECRET_KEY || "fallback_secret_key", 
        expiry: string = process.env.TOKEN_EXPIRES_IN || "7d"
    ){
        this.secretKey = key;
        this.expiresIn = expiry
    }

    generateToken(payload: TokenPayload): string {
        return jwt.sign(payload, this.secretKey, {expiresIn: this.expiresIn as any})
    }
}