const { MessageEmbed, Client, MessageButton, MessageActionRow } = require("discord.js");
const { convertTime } = require('../../utils/convert.js');
const { trackStartEventHandler } = require("../../utils/functions");
const db = require("../../schema/setup");

module.exports = {
	name: "playerStart",
	/**
	 * 
	 * @param {Client} client 
	 * @param {*} player 
	 * @param {*} track 
	 */
	run: async (client, player, track) => {
		let guild = client.guilds.cache.get(player.guild);
		if (!guild) return;
		let channel = guild.channels.cache.get(player.text);
		if (!channel) return;
		let data = await db.findOne({ Guild: guild.id });
		if (data && data.Channel) {
			let textChannel = guild.channels.cache.get(data.Channel);
			const id = data.Message;
			if (channel === textChannel) {
				return await trackStartEventHandler(id, textChannel, player, track, client);
			} else {
				await trackStartEventHandler(id, textChannel, player, track, client);
			};
		}
		const emojiplay = client.emoji.play;

		const main = new MessageEmbed()
      .setAuthor({ name: 'Now Playing', iconURL: 'https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587', url: 'https://discord.com/api/oauth2/authorize?client_id=1079032593472831610&permissions=1103814061398&scope=bot' })
			.setDescription(`\n[${track.title} - ${player.current.author}](https://discord.gg/)`)
      .addFields(
		{ name: '__**Duration**__', value: `${track.isStream ? '[**◉ LIVE**]' : convertTime(player.current.length)}`, inline: true },
    { name: '\u200B', value: '\u200B', inline: true },
		{ name: '__**Requester**__', value: `${track.requester.tag}`, inline: true },
	)
			.setColor(client.embedColor)
			
			.setThumbnail(`https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587`)
			  const but3 = new 
MessageButton().setCustomId(`${guild.id}pause`).setEmoji(`<:square:1122903050999300128>`).setStyle('SECONDARY').setDisabled(false)
        const but2 = new MessageButton().setCustomId(`${guild.id}previous`).setEmoji(`<:previous:1122902964659556463>`).setStyle('SECONDARY').setDisabled(false)
        const but4 = new MessageButton().setCustomId(`${guild.id}skip`).setEmoji(`<:next:1122903011786760274>`).setStyle('SECONDARY').setDisabled(false)
        const but1 = new MessageButton().setCustomId(`${guild.id}voldown`).setLabel(`Volume Down`).setStyle('SECONDARY').setDisabled(false)
        const but5 = new MessageButton().setCustomId(`${guild.id}volup`).setLabel(`Volume Up`).setStyle('SECONDARY').setDisabled(false)
          client.channels.cache.get(player.text)?.send({
            embeds: [main],
            components: [
              new MessageActionRow()
              .addComponents(but1, but2, but3, but4, but5)
            ]
          }).then(x => player.data.set("message", x));
	}
};
