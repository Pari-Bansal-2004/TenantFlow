import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;
export interface JWTPayload {
    id: number;
    email: string;
    name: string;
}

export function generateToken(payload: JWTPayload) {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: "7d",
    });
}

export function verifyToken(token: string){
    try{
        return jwt.verify(token, JWT_SECRET) as JWTPayload;
    }catch(error){
        return null;
    }
}