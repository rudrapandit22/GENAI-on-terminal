import nodemailer from "nodemailer";
console.log("========== GOOGLE ENV CHECK ==========");
console.log("GOOGLE_USER:", process.env.GOOGLE_USER);
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);
console.log(
    "GOOGLE_CLIENT_SECRET:",
    process.env.GOOGLE_CLIENT_SECRET ? "Present" : "Missing"
);
console.log(
    "GOOGLE_REFRESH_TOKEN:",
    process.env.GOOGLE_REFRESH_TOKEN ? "Present" : "Missing"
);
console.log("=====================================");
const transporter = nodemailer.createTransport({
    service:"gmail",
    auth: {
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    }
})


transporter.verify()
    .then(()=>{console.log("Email transporter is ready to send emails");})
    .catch((err) => {
        console.error("email transporter verification failed");
        console.error(err);
    });

    export async function sendemail({to,subject,html,text}){
        const mailoptions = {
            from: process.env.GOOGLE_USER,
            to,
            subject,
            html,
            text
        };

        const details = await transporter.sendMail(mailoptions);
        console.log("Email sent",details)

        return "email sent successfully ,to "+to;

    }

