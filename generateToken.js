import { google } from "googleapis";
import readline from "readline/promises";
import "dotenv/config";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    "http://localhost:3000"
);

const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
        "https://mail.google.com/"
    ],
});

console.log("\nOpen this URL in your browser:\n");
console.log(authUrl);

const code = await rl.question(
    "\nPaste the code from the URL here: "
);

try {
    const { tokens } = await oauth2Client.getToken(code);

    console.log("\n========== TOKENS ==========");
    console.log("Access Token:");
    console.log(tokens.access_token);

    console.log("\nRefresh Token:");
    console.log(tokens.refresh_token);

    console.log("\nUpdate your .env:");
    console.log(
        `GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}`
    );

} catch (error) {
    console.error("\nError generating token:");
    console.error(error);
}

rl.close();