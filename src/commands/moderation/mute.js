const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'mute',
  category: 'Moderation',
  aliases: ['timeout'],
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
    .addField('**Usage**',`\`\`\`mute <member> [reason]\`\`\``)
    .setTimestamp()
    .setColor(client.embedColor);

    const mutemsg = new MessageEmbed()
    .setAuthor({ name: `Muted`, iconURL: client.user.displayAvatarURL()})
    .setDescription('Muted Successfully')
    .setTimestamp()
    .setColor(client.embedColor);
    
    let member = message.mentions.members.first();
    if (!member) return message.reply({ embeds: [embed] })
    message.reply({ embeds: [mutemsg] })
 member.timeout(500 * 60 * 1000)
  },
};
