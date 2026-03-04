import User from "../model/user.model.js"
class UserController
{
    //for everyone
    getUser = async (req, res) =>
    {
        const userId = req.user.sub.toString();
        try {
            const user = await User.findById(userId)
            const { _id, role, email, name } = user._doc;
            return res.send({
                success: true,
                message: "user fetched successfully",
                user: { id: _id, role, email, name }
            });
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: true,
                message: error.message
            });
        }
    }
    //for superadmin
    getAllUser = async (req, res) =>
    {
        try {
            const users = await User.find();

            const formattedUsers = users.map(user => ({
                _id: user._doc._id,
                role: user._doc.role,
                email: user._doc.email,
                name: user._doc.name
            }));
            return res.send({
                success: true,
                message: "user fetched successfully",
                users: formattedUsers
            });
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                success: true,
                message: error.message
            });
        }
    }
    //for super admin
    updateUserRole = async (req, res) =>
    {
        if (req.user.role == "SUPERADMIN") {
            const userId = req.params.id;
            const { role } = req.body;
            try {
                const user = await User.findByIdAndUpdate(userId, { role: role })
                if (user) {
                    return res.send({
                        status: true,
                        message: "user has successfully updated",
                        user:user
                    })
                }
            } catch (error) {
                console.log(error);
                 return res.send({
                        status: true,
                        message: error.message,
                    })
            }
        }

    }

}
export default new UserController();