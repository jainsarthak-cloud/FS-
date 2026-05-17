const mongoose = require("mongoose")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    name: {
        required: true,
        type: String,
        trim: true
    },
    password: {
        required: true,
        type: String,
    },
    email: {
        required: true,
        unique: true,
        type: String,
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    profilePic:{
        type:String,
        default:""
    }
},
{
    timestamps:true
})

userSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return
    }

    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.generateJWT = function () {
    let token = jwt.sign(
        {
            id: this._id
        },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: '1h'
        }
    )
    return token
}

userSchema.methods.comparePassword = async function (password) {
    let checkPass = await bcrypt.compare(password, this.password)
    return checkPass
}

const UserModel = mongoose.model('user', userSchema)

module.exports = UserModel


