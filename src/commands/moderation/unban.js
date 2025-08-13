const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'unban',
  category: 'Moderation',
  aliases: ['ub'],
  description: 'gives avatar of user',
  args: false,
  usage: '',
  userPrams: ['BAN_MEMBERS'],
  botPrams: ['KICK_MEMBERS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    const embed = new MessageEmbed()  
    .setAuthor({ name: `Unban`, iconURL: client.user.displayAvatarURL()})
    .addField('**Usage**',`\`\`\`unban <member>\`\`\``)
    .setTimestamp()
    .setColor(client.embedColor);
    
    const unbanmsg = new MessageEmbed()
    .setAuthor({ name: `Unbanned`, iconURL: client.user.displayAvatarURL()})
    .setDescription('Successfully Unbanned From The Server!')
    .setTimestamp()
    .setColor(client.embedColor);
    let member = message.mentions.members.first();
    if (!member) return message.reply({ embeds: [embed]})
    message.reply({ embeds: [kickmsg]})
 member.unban()
  },
};
