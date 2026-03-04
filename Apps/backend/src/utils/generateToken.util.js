import jwt from "jsonwebtoken"

class GenerateToken
{
    generateAccessToken = async (user) =>
    {
        const tokenPayload = {
            sub: user._id,
            role:user.role
        }
        const jwt_access_secret = process.env.JWT_ACCESS_SECRET;
        const accessToken = await jwt.sign(tokenPayload, jwt_access_secret, { expiresIn: '3h' })
        return accessToken;
    }
    generateRefreshToken = async (user) =>
    {
        const tokenPayload = {
            sub: user._id,
            role:user.role,
        }
        const jwt_refresh_secret=process.env.JWT_REFRESH_SECRET
        const refreshToken = await jwt.sign(tokenPayload, jwt_refresh_secret, { expiresIn: '7d' })
        return refreshToken;
    }
}
export default new GenerateToken()