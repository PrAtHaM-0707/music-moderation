const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'unmute',
  category: 'Moderation',
  aliases: ['untimeout', 'um'],
  description: 'gives avatar of user',
  args: false,
  usage: '',
  userPrams: ['KICK_MEMBERS'],
  botPrams: ['KICK_MEMBERS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    const embed = new MessageEmbed()
    .setAuthor({ name: `Mute`, iconURL: client.user.displayAvatarURL()})
    .addField('**Usage**',`\`\`\`unmute <member>\`\`\``)
    .setTimestamp()
    .setColor(client.embedColor);

    const unmutemsg = new MessageEmbed()
    .setAuthor({ name: `Unmuted`, iconURL: client.user.displayAvatarURL()})
    .setDescription('Unmuted Successfully')
    .setTimestamp()
    .setColor(client.embedColor);
    
    let member = message.mentions.members.first();
    if (!member) return message.reply({ embeds: [embed] })
    message.reply({ embeds: [unmutemsg] })
 member.timeout(500 * 60 * 1000)
  },
};
