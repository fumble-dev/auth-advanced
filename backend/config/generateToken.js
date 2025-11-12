import jwt from 'jsonwebtoken'
import { redisClient } from '../index.js';

export const generateToken = async (id, res) => {
    const accessToken = jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "1m"
    })

    const refreshToken = jwt.sign({ id }, process.env.RERESH_SECRET, {
        expiresIn: "7d"
    })

    const refreshTokenKey = `refresh_token:${id}`;

    await redisClient.setEx(refreshToken, 7 * 24 * 60 * 60, refreshToken)

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        // secure: true,
        sameSite: "None",
        maxAge: 1 * 60 * 1000
    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        // secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return { accessToken, refreshToken }
}