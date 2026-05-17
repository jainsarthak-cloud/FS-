const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'jainsarthak575@gmail.com',
        pass: 'kofeszgtaexguwhs'
    }
})

const sendMailTo = async (to, subject, html) => {
    let options = {
        from: 'jainsarthak575@gmail.com',
        to,
        subject,
        html
    }
    return await transporter.sendMail(options)
}

module.exports = sendMailTo