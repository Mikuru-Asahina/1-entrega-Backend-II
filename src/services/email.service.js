import nodemailer from "nodemailer"

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,    
            pass: process.env.GMAIL_APP_PASS // NO es la contraseña normal, es la clave de aplicación
        }
        })
    }
    async sendPurchaseConfirmation({ to, subject, html }) {
        try {
        const mailInfo = await this.transporter.sendMail({
            from: `"Mi Tienda" <${process.env.GMAIL_USER}>`,
            to,
            subject,
            html
        })
        console.log("📧 Email enviado:", mailInfo.messageId)
        return mailInfo
        } catch (error) {
        console.error("❌ Error enviando email:", error)
        throw new Error("Error enviando correo")
        }
    }
}

export default new EmailService()
