const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'kick',
  category: 'Moderation',
  aliases: ['k'],
  description: 'kick a member from the server',
  args: false,
  usage: '',
  userPrams: ['KICK_MEMBERS'],
  botPrams: ['KICK_MEMBERS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    const embed = new MessageEmbed()  
    .setAuthor({ name: `Kick`, iconURL: client.user.displayAvatarURL()})
    .addField('**Usage**',`\`\`\`kick <member> [reason]\`\`\``)
    .setTimestamp()
    .setColor(client.embedColor);
    
    const kickmsg = new MessageEmbed()
    .setAuthor({ name: `Kicked`, iconURL: client.user.displayAvatarURL()})
    .setDescription('Successfully Kicked From The Server!')
    .setTimestamp()
    .setColor(client.embedColor);
    
    let member = message.mentions.members.first();
    if (!member) return message.reply({ embeds: [embed]})
    const reason = message.content.split(args[0])[1].trim()
    message.reply({ embeds: [kickmsg]})
 member.kick()
  },
};