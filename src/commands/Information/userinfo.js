
const moment = require('moment') // npm i moment
moment.locale('ENG')

const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'userinfo',
  category: 'Information',
  aliases: ['ui'],
  description: 'gives userinfo',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  execute: async (message, args, client, prefix) => {
    
    const member = message.mentions.members.first() || message.member
        // For Status Of User, We Will Use Emoji To Look Nice
        
    
    
    const embed = new MessageEmbed()
        .setTitle(` ${member.user.username}#${member.user.discriminator}`, member.user.displayAvatarURL())
        
        .addField(' **Account Information**', `**• ID: **${member.id}
**• Username: **${member.user.username}
**• Discriminator: **#${member.user.discriminator}
**• Registered: **${moment.utc(member.user.createdAt).format('LLLL')}`) // We Use Emojis Also
        .addField(' **Profile Picture**', `**• Download: **[Click Me](${member.displayAvatarURL({ size: 4096, dynamic: true, format: "png" })})`)
    .setThumbnail(member.user.displayAvatarURL())

        
        
        await message.reply({ embeds: [embed] });
  },
};