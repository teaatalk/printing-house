import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'deerenajan@gmail.com',       // zameni svojim gmail nalogom
        pass: 'gtgjfxhexdzjqifd'          // zameni Google App Password-om (ne obicna lozinka)
    }
})

export const sendMail = (to: string, subject: string, text: string) => {
    return transporter.sendMail({
        from: 'Printing House bid <eerenajan@gmail.com>',
        to,
        subject,
        text
    })
}