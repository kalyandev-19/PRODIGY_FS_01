const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // Use test ethereal account or console logging if SMTP credentials not provided
    if (process.env.SMTP_HOST && process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT || 587,
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD
            }
        });

        const message = {
            from: `${process.env.FROM_NAME || 'Admin'} <${process.env.FROM_EMAIL || 'admin@example.com'}>`,
            to: options.email,
            subject: options.subject,
            text: options.message
        };

        const info = await transporter.sendMail(message);
        console.log('Message sent: %s', info.messageId);
    } else {
        console.log('=============================================');
        console.log(`[Development Mode] Email to: ${options.email}`);
        console.log(`[Subject]: ${options.subject}`);
        console.log(`[Message]: \n${options.message}`);
        console.log('=============================================');
        // If no credentials, we just log to console
    }
};

module.exports = sendEmail;
