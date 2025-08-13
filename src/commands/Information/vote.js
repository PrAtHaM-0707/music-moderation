const { MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'vote',
  category: 'Information',
  aliases: ['vme'],
  description: 'Invite Me ',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: [''],
  owner: true,
  execute: async (message, args, client, prefix) => {
    var invite = client.config.links.invite;
    const row = new MessageActionRow().addComponents(
      new MessageButton().setLabel('Vote').setStyle('LINK').setURL('https://discord.gg/'),
    );
    const mainPage = new MessageEmbed()
      .setDescription(`Click Here [Vote Me](https://discord.gg/) To Vote Me Or Click Below `)
      .setColor(client.embedColor);
    message.reply({ embeds: [mainPage], components: [row] });
  },
};
