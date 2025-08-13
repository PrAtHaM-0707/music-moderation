const { MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'badges',
  category: 'Owner',
  aliases: [],
  description: 'tells about bot',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: true,
  execute: async (message, args, client, prefix) => {

    const embed = new MessageEmbed()
      .setAuthor({ name: `${client.user.username}`, iconURL: client.user.displayAvatarURL()})
            .setThumbnail(client.user.displayAvatarURL( {dynamic : true }))
            .setColor('#2f3136')
.addField('**__ BADGES__**',`<:DeveloperBadge:1040683769234989186>・**Developer**\n<:4E_crown:1046292079862612118>・**Owner**\n<:day:1040683919416238131>・**Staff**\n<:SA_Donator:1044975619148107836>・**VIP**\n<:SA_Donator:1044975619148107836>・**Friend**\n<:SA_Donator:1044975619148107836>・**Supporter**`, true)

    await message.reply({ embeds: [embed] });
  },
};
