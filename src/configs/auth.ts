const jwtSecret = process.env.JWT_SECRET

if (!jwtSecret) {
    throw new Error("JWT_SECRET não foi definida no .env (veja o .env.example)")
}

export const authConfig = {
    jwt: {
        secret: jwtSecret,
        expiresIn: 60 * 60 * 24, 
    }
}