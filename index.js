import express from 'express';
import bodyParser from 'body-parser';
import fetch from 'node-fetch';

const BOT_TOKEN = '8533900580:AAEOxCIgC83eWw9uVcSV8Xk98S2Wp0oRyZM';

const app = express();
app.use(bodyParser.json());

app.post('/', async (req, res) => {
    const message = req.body.message;
    if (!message) return res.send('ok');

    const chat_id = message.chat.id;
    const text = message.text || '';

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id, text: `Siz yozdingiz: ${text}` })
    });

    console.log('Xabar qabul qilindi:', text);
    res.send('ok');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));