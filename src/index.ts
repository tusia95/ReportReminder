import TelegramBot from 'node-telegram-bot-api';
import cron from 'node-cron';

// Replace with your bot token from BotFather
const token = '7996374242:AAFGmRzbI9EOZBwRR2LNO09LC4sNpnlClEM';

const groupId = '-1002310905501'// Create a bot instance
const bot = new TelegramBot(token, { polling: true });

// Message to send
const message = 'Привет! Отправь пожалуйста отчет о сегодняшних активностях!';

// Schedule the message to be sent every day at 6:30 PM working days only
cron.schedule('32 14 * * 1-5', () => {
    bot.sendMessage(groupId, message)
        .then(() => console.log('Reminder sent successfully'))
        .catch((error) => console.error('Error sending reminder:', error));
});

console.log('Bot is running...');
