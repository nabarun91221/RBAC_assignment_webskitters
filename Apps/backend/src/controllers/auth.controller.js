import User from "../model/user.model.js"
import GenerateTokenUtil from "../utils/generateToken.util.js"
import Otp from "../model/otp.model.js"
import readTemplate from "../utils/readTemplate.utils.js"
import sendMail from "../utils/mail.service.js"
class AuthController
{
  registerUser = async (req, res) =>
  {
    const { name, email, password } = req.body;
    try {
      const user = await User.findOne({ email: email });
      if (user) {
        return res.send({
          success: false,
          message: "user already exist",
        })
      }
      const newUser = await User.create({ name, email, password })
      if (!newUser) {
        return res.send({
          success: false,
          message: "user creation failed",
        })
      }
      const isOtpForThisMailExist = await Otp.findOne({ personalMail: email });
      if (isOtpForThisMailExist) {
        return res.send({
          success: false,
          message: `A OTP is already generated for this the same mail id: ${email}`
        })
      }
      const OTP = await Otp.create({ personalMail: email });
      console.log(OTP);
      if (OTP) {
        const mailTemplate = await readTemplate("otp.html", OTP.otp);
        if (!mailTemplate) {
          return res.send({
            success: false,
            message: "can't read email template"
          })
        }
        const info = await sendMail({
          mailTemplate: mailTemplate,
          receiverEmail: email,
          subject: "Please verify your email"
        });
        console.log(info);
        if (info) {
          return res.send({
            success: true,
            message: `OTP has been send to the mail ${email}`
          })
        }
        return res.send({
          success: false,
          message: "can't send the mail"
        })

      }


    } catch (error) {
      console.log(error);
      return res.send({
        success: false,
        message: error.message
      })
    }
  }
  logIn = async (req, res) =>
  {
    try {
      const user = await User.findOne({ email: req.body.email });

      if (!user) {
        return res.status(401).send({
          success: false,
          message: "no user found with this email"
        });
      }
      if (!user.isActive) {
        return res.status(401).send({
          success: false,
          message: "please verify your email with the otp that has been send."
        });
      }

      const isSame = await user.comparePasswords(req.body.password);

      if (!isSame) {
        return res.status(401).send({
          success: false,
          message: "password verification failed"
        });
      }

      const accessToken = await GenerateTokenUtil.generateAccessToken(user);
      const refreshToken = await GenerateTokenUtil.generateRefreshToken(user);

      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 3 * 60 * 60 * 1000
      });

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      const { _id, name, email, role } = user

      return res.send({
        success: true,
        message: "successful login",
        user: {
          id: _id.toString(),
          name: name.toString(),
          email: email.toString(),
          role: role.toString()

        }

      });

    } catch (error) {
      console.log(error);
      return res.status(500).send({
        success: false,
        message: error.message
      });
    }
  };

  logout = async (req, res) =>
  {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken", { path: "/refresh" });
    res.status(200).json({
      success: true,
      message: "successful logout"
    });
  }
}
export default new AuthController()