

// import TelegramBot from "node-telegram-bot-api";

// const token = "8673770449:AAFtvD6X6_I05YpthLnGnmTq0XFNtoVtL_o";
// const bot = new TelegramBot(token, { polling: true });

// bot.on("message", (msg) => {
//     if (!msg.text) return;

//     const text = msg.text.trim();
//     const letterCount = text.replace(/\s/g, "").length;

//     bot.sendMessage(
//         msg.chat.id,
//         `"${text}" matni ${letterCount} ta harfdan iborat.`
//     );
// });




import TelegramBot from 'node-telegram-bot-api';

const token = "8673770449:AAFtvD6X6_I05YpthLnGnmTq0XFNtoVtL_o";

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
    console.log(msg);

    if (msg.text === '/start') {
        bot.sendMessage(
            msg.from.id,
            msg.from.first_name + " Assalomu alaykum, botga xush kelibsiz!"
        );

        bot.sendMessage(msg.from.id, "Birini tanlang:", {
            reply_markup: {
                keyboard: [
                    [{ text: "Dog" }],
                    [{ text: "Cat" }]
                ],
                resize_keyboard: true,
            }
        });

    } else if (msg.text === "Dog") {
        bot.deleteMessage(msg.from.id, msg.message_id); 
        bot.sendPhoto(msg.from.id, "./dog.png");

    } else if (msg.text === "Cat") {
        bot.deleteMessage(msg.from.id, msg.message_id);
        bot.sendPhoto(msg.from.id, "./cat.png");
    }
});