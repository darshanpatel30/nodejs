require('dotenv').config();
const bycrypt = require('bcryptjs');
const user = require('./../model/user');

const createUser = async (req, res) => {

    const { name, email, password, staff, invitationcode, secretkey } = req.body;
    try {
        if (!email) {
            return res.status(401).json({
                message: "Email address required 11"
            });
        }


        if (password) {
            if ((password.length) < 7) {
                return res.status(401).json({
                    message: "Password must be a minimum of 8 characters with at least one letter and one number."
                });
            }
        } else {
            return res.status(401).json({
                message: "Password required"
            });
        }
        const passwordHash = await bycrypt.hash(password, 12);

        let role = 'client';
        let activeuser = false;
        if (staff) {
            if (invitationcode) {
                if (staff === "agent" || staff === "supervisor") {
                    if (invitationcode === process.env.STAFFINVITATIONCODE) {
                        role = staff;
                        activeuser = true;
                    }
                } else {
                    return res.status(401).json({
                        message: "Staff Role not match, please enter correct value"
                    });
                }
            } else {
                return res.status(401).json({
                    message: "Staff Registration required Inviation code"
                });
            }

        } else if (secretkey) {
            if (secretkey === process.env.ADMINACTIVATIONCODE) {
                role = 'admin';
                activeuser = true;
            }
        }
        const newusercreate = await user.insertOne({ name: name, email: email, password: passwordHash, role: role, isactive: activeuser });
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newusercreate
        })
    } catch (error) {
        return res.status(401).json({
            message: error
        });
    }

}

module.exports = createUser;