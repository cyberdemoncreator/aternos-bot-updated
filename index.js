const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: process.env.MC_HOST,
  port: parseInt(process.env.MC_PORT),
  username: process.env.MC_USERNAME,
  password: process.env.MC_PASSWORD || undefined,
  version: "1.21.8", // Match your server version
  auth: 'mojang' // TLauncher uses 'mojang' for cracked mode
});

bot.on('login', () => {
  console.log('Bot has logged in.');
  setTimeout(() => {
    // Auto register/login if AuthMe is installed
    if (process.env.MC_PASSWORD) {
      bot.chat(`/register ${process.env.MC_PASSWORD} ${process.env.MC_PASSWORD}`);
      bot.chat(`/login ${process.env.MC_PASSWORD}`);
    }
  }, 5000);
});

bot.on('spawn', () => {
  console.log('Bot spawned, starting anti-AFK.');
  setInterval(() => {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 10000);
});

bot.on('error', err => console.log('Error:', err));
bot.on('end', () => {
  console.log('Bot disconnected. Reconnecting in 5 seconds...');
  setTimeout(() => bot.connect(), 5000);
});
