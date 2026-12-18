const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/shadowminiDeneth/SHADOW-MINI-V2/blob/main/images/WhatsApp%20Image%202026-12-17%20at%2021.28.17.jpeg?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 SHADOW-MD Is Alive Now😍*",
BOT_OWNER: '94752639454',  // Replace with the owner's phone number



};
