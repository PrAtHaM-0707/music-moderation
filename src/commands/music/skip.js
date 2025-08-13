const { MessageEmbed } = require('discord.js');

module.exports = {
  name: 'skip',
  aliases: ['s'],
  category: 'Music',
  description: 'To skip the current playing song.',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  dj: true,
  owner: false,
  player: true,
  inVoiceChannel: true,
  sameVoiceChannel: true,
  execute: async (message, args, client, prefix) => {
    const player = client.manager.players.get(message.guild.id);
    if (!player.current) {
      let thing = new MessageEmbed().setColor('RED').setDescription('There is no music playing.');
      return message.reply({ embeds: [thing] });
    }
    if (player.queue.length == 0) {
      let noskip = new MessageEmbed()
        .setColor(client.embedColor)
        .setDescription(`No more songs left in the queue to skip.`);
      return message.reply({ embeds: [noskip] });
    }

    await player.player.stopTrack();

    const emojiskip = client.emoji.skip;

    let thing = new MessageEmbed()
      .setAuthor({ name: 'Skipped the Song!', iconURL: 'https://images-ext-1.discordapp.net/external/OL6yYTj0fVRd9DbCTgDakvT7Gufl2d9w5YFtnRZselM/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1050040751825887342/ef1451ac53e3a660cf366e824cd5da90.webp?width=663&height=663', url: 'https://discord.com/api/oauth2/authorize?client_id=1050040751825887342&permissions=8&scope=bot' })
      .setDescription(`[${player.current.title}](${player.current.uri})`)
      .setColor(client.embedColor);
    return message.reply({ embeds: [thing] }).then((msg) => {
      setTimeout(() => {
        msg.delete();
      }, 3000);
    });
  },
};