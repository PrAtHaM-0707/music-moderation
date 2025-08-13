const { Discord, MessageEmbed, MessageActionRow, MessageButton, Util } = require('discord.js');
const { parse } = require("twemoji-parser");
module.exports = {
  name: 'enlarge',
  category: 'Information',
  aliases: ['el', 'big'],
  description: 'gives avatar of user',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    const emoji = args[0];
    if (!emoji) return message.reply("No emoji provided!");

   let custom = Util.parseEmoji(emoji);
    const embed = new MessageEmbed()
      .setTitle(``)
      .setColor("RED")
    .setImage(`https://cdn.discordapp.com/emojis/${custom.id}.${
          custom.animated ? "gif" : "png"
        }`)
      .setFooter(`\`Wofi\``);
        message.channel.send(`https://cdn.discordapp.com/emojis/${custom.id}.${
          custom.animated ? "gif" : "png"
        }`)
  },
};
