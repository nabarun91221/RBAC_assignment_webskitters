import Otp from "../model/otp.model.js";
import sendMail from "../utils/mail.service.js";
import readTemplate from "../utils/readTemplate.utils.js"
import User from "../model/user.model.js";
class OtpControllers
{
    createOptAndSendMail = async (req, res) =>
    {
        const { email } = req.params;
        try {
            const isOtpForThisMailExist = await Otp.findOne({ personalMail: email });
            if (isOtpForThisMailExist) {
                return res.send({
                    success: false,
                    message: `A OTP is already generated for this the same mail id: ${email} before. please wait sometime before trying to register again with te same mailid`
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
    verifyEmailWithOtp = async (req, res) =>
    {
        const { email } = req.params
        const { otp } = req.body

        try {

            await Otp.findOneAndUpdate({ otp: otp, personalMail: email }, { isUsed: true });
            await User.findOneAndUpdate({ email: email }, { isActive: true });
            return res.send({
                success: true,
                message: `${email} is verified`
            })

        } catch (error) {
            console.log(error)
            return res.send({
                success: false,
                message: error.message
            })
        }
    }
}

export default new OtpControllers();