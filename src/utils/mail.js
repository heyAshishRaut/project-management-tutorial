import Mailgen from "mailgen"
import nodemailer from "nodemailer"

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "https://task-manager.com"
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHtml = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASSWORD
        }
    })

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }

    try {
        await transporter.sendMail(mail)
    } catch(e) {
        console.error("Email service failed")
    }
}

const emailVerificationMailGenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to our App! We're excited to have you onboard",
            action: {
                instructions: "To verify your email, please link on following button",
                button: {
                    color: '#22BC66',
                    text: "Verify your email",
                    link: verificationUrl
                }
            },
            outro: "Need help, or have question just reply to this email, we'd love to help."
        }
    }
}

const forgotPasswordMailGenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username,
            intro: "We got a request to reset the password",
            action: {
                instructions: "To reset your password, please link on following button",
                button: {
                    color: '#F9CB50',
                    text: "Reset your password",
                    link: passwordResetUrl
                }
            },
            outro: "Need help, or have question just reply to this email, we'd love to help."
        }
    }
}

export {
    emailVerificationMailGenContent, forgotPasswordMailGenContent, sendEmail
}