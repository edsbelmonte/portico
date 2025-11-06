import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import twilio from "twilio";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const { TWILIO_SID, TWILIO_TOKEN, TWILIO_NUMBER, ORIGINS } = process.env;
const client = twilio(TWILIO_SID, TWILIO_TOKEN);

app.get("/ping", (req, res) => {
res.json({
ok: true,
service: "portico-proxy",
region: "ohio",
twilio_number: TWILIO_NUMBER,
date_deployed: new Date().toISOString(),
});
});

app.post("/sms", async (req, res) => {
const { to, message } = req.body;
try {
const msg = await client.messages.create({
to,
from: TWILIO_NUMBER,
body: message,
});
res.json({ success: true, sid: msg.sid });
} catch (err) {
res.status(500).json({ error: err.message });
}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portico proxy running on ${PORT}`));