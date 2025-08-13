const { MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'about',
  category: 'Information',
  aliases: [],
  description: 'tells about bot',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  execute: async (message, args, client, prefix) => {
    var support = client.config.links.support;
    var invite = client.config.links.invite;
    var vote = client.config.links.vote;

    const row = new MessageActionRow().addComponents(
      new MessageButton().setLabel('Invite').setStyle('LINK').setURL(invite),
      new MessageButton().setLabel('Support').setStyle('LINK').setURL(support),
      new MessageButton().setLabel('Vote').setStyle('LINK').setURL(vote),
 );

    const embed = new MessageEmbed()
      .setAuthor({ name: `${client.user.username}`, iconURL: client.user.displayAvatarURL()})
            .setThumbnail(client.user.displayAvatarURL( {dynamic : true }))
            .setColor('#2f3136')
.addField('<a:developer:1170976664403058818> __Developer__', '[**dat.boi07**](https://discord.com/users/1095038359480574102)', true)
    .setDescription(`Hey, I am **__${client.user.username}__**\n\nA Music Bot With Some Extraordinary Features And Best Sound Quality Features You Can View All My Commands By Doing \`${prefix}help\`\n\nHere is my [src code](https://www.youtube.com/shorts/tzJuDQnNnkY) !`)
            .setFooter('Made by Meta Matrix')

    await message.reply({ embeds: [embed], components: [row] });
  },
};
