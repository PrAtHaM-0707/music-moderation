const { MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'membercount',
  category: 'Information',
  aliases: ['mc'],
  description: 'gives new alert',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  execute: async (message, args, client, prefix) => {
    var support = client.config.links.support;

    
    let embed = new MessageEmbed()
        .setTitle(`Members`)
        .setDescription(`${message.guild.memberCount}`)
        .setTimestamp()
        message.channel.send({ embeds: [embed] })
  },
};
