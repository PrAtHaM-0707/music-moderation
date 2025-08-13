const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'banner',
  category: 'Information',
  aliases: ['ba'],
  description: 'gives avatar of user',
  args: false,
  usage: '',
  userPrams: [''],
  botPrams: [''],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {
    let user = message.mentions.users.first() || client.users.cache.get(args[0]) || message.author;
    await user.fetch().then(user => {
    banner = user.bannerURL({
              dynamic: true,
              size: 4096,
            })
    })
    let embed = new MessageEmbed()
        .setTitle(`${user.username}'s banner`)

       
   
        .setImage(banner)
        
        message.channel.send({ embeds: [embed] })
  },
};
