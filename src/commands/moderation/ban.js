const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'ban',
  category: 'Moderation',
  aliases: ['b'],
  description: 'ban a member from server',
  args: false,
  usage: '',
  userPrams: ['BAN_MEMBERS'],
  botPrams: ['KICK_MEMBERS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    const embed = new MessageEmbed()
    .setAuthor({ name: `Ban`, iconURL: client.user.displayAvatarURL()})
    .addField('**Usage**',`\`\`\`ban <member> [reason]\`\`\``)
    .setTimestamp()
    .setColor(client.embedColor);

    const banmsg = new MessageEmbed()
    .setAuthor({ name: `Banned`, iconURL: client.user.displayAvatarURL()})
    .setDescription('Successfully Banned From The Server!')
    .setTimestamp()
    .setColor(client.embedColor);
    
    let member = message.mentions.members.first();
    if (!member) return message.reply({ embeds: [embed]});
    const reason = message.content.split(args[0])[1].trim()
    message.reply({ embeds: [banmsg]})
 member.ban()
  },
};