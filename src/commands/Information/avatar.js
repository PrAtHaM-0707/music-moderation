const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

module.exports = {
  name: 'avatar',
  category: 'Information',
  aliases: ['av'],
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
    avatar = user.displayAvatarURL({
              dynamic: true,
              size: 4096,
            })
    })
    let embed = new MessageEmbed()
        .setTitle(`${user.tag}'s avatar`, user.displayAvatarURL({ dynamic: true }))
        .setDescription(`[\`PNG\`](${user.displayAvatarURL({
          format: "png",
          dynamic: false
        })}) | [\`JPG\`](${user.displayAvatarURL({
          format: "jpg",
          dynamic: false
        })}) | [\`GIF\`](${user.displayAvatarURL({
          format: "gif",
          dynamic: true
        })})`
        )

       
   
        .setImage(avatar)
        .setFooter(`Requested by ${message.author.tag}`)
        .setTimestamp();
        
        message.channel.send({ embeds: [embed] })
  },
};
