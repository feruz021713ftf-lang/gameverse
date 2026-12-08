/**
 * GAMEVERSE Telegram Bot
 * 
 * Commands:
 * /start - Start & account linking
 * /profile - View profile
 * /squad - Squad info
 * /tournaments - Active tournaments
 * /rank - Current ranking
 * /quests - Daily quests
 * /invite - Referral link
 * /settings - Bot settings
 */

import { Telegraf, Context } from 'telegraf';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('TELEGRAM_BOT_TOKEN is required');
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// /start
bot.start(async (ctx: Context) => {
  const welcomeMessage = `
🎮 *GAMEVERSE* ga xush kelibsiz!

Har bir gamer o'z o'rniga ega.

Hisobingizni bog'lash uchun veb-saytga o'ting yoki quyidagi buyruqlardan foydalaning:

/profile - Profilingiz
/squad - Jamoangiz
/tournaments - Turnirlar
/rank - Reyting
/quests - Questlar
/invite - Do'stlarni taklif qilish
  `;
  await ctx.replyWithMarkdown(welcomeMessage);
});

// /profile
bot.command('profile', async (ctx) => {
  await ctx.reply(
    `👤 *Profil*\n\nGamer ID: GVXXXXXXXX\nLevel: 1\nXP: 0\n\nTo'liq profilni ko'rish uchun Mini Appni oching.`,
    { parse_mode: 'Markdown' }
  );
});

// /tournaments
bot.command('tournaments', async (ctx) => {
  await ctx.reply(
    `🏆 *Faol turnirlar*\n\n1. Valorant Weekly Cup\n2. CS2 Open Championship\n\nBatafsil ma'lumot uchun veb-saytga o'ting.`,
    { parse_mode: 'Markdown' }
  );
});

// /rank
bot.command('rank', async (ctx) => {
  await ctx.reply(
    `📊 *Sizning reytingingiz*\n\nO'rin: —\nLevel: 1\nXP: 0\n\nFaol bo'ling va reytingda o'sing!`,
    { parse_mode: 'Markdown' }
  );
});

// /squad
bot.command('squad', async (ctx) => {
  await ctx.reply(
    `👥 *Jamoa*\n\nHozircha jamoangiz yo'q.\n\nJamoa topish yoki yaratish uchun veb-saytga o'ting.`,
    { parse_mode: 'Markdown' }
  );
});

// /quests
bot.command('quests', async (ctx) => {
  await ctx.reply(
    `🎯 *Kunlik questlar*\n\n□ Profilni to'ldirish (+50 XP)\n□ 1 ta post yaratish (+30 XP)\n□ Turnirga ro'yxatdan o'tish (+100 XP)`,
    { parse_mode: 'Markdown' }
  );
});

// /invite
bot.command('invite', async (ctx) => {
  const userId = ctx.from?.id;
  await ctx.reply(
    `🔗 *Taklif havolasi*\n\nDo'stlaringizni taklif qiling va XP oling!\n\nhttps://t.me/gameverse_bot?start=ref_${userId}`,
    { parse_mode: 'Markdown' }
  );
});

// Error handling
bot.catch((err, ctx) => {
  console.error(`Error for ${ctx.updateType}:`, err);
});

// Start bot
bot.launch().then(() => {
  console.log('GAMEVERSE Telegram Bot is running...');
});

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
