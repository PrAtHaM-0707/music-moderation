const { MessageActionRow, MessageButton, MessageEmbed } = require("discord.js");
const db = require("../../schema/setup");

module.exports = {
    name: "playerCreate",
    run: async (client, player) => {
        client.logger.log(`Player Create in @ ${player.guild}`, "log");

        let guild = client.guilds.cache.get(player.guild);
        if (!guild) return;
        const data = await db.findOne({ Guild: guild.id });
        if (!data) return;

        let channel = guild.channels.cache.get(data.Channel);
        if (!channel) return;

        let message;
        try {

            message = await channel.messages.fetch(data.Message, { cache: true });

        } catch (e) { };

        if (!message) return;
        const but3 = new MessageButton().setCustomId(`${message.guildId}pause`).setEmoji(`<:square:1122903050999300128>`).setStyle('DANGER').setDisabled(false)
        const but2 = new MessageButton().setCustomId(`${message.guildId}previous`).setEmoji(`<:previous:1122902964659556463>`).setStyle('SECONDARY').setDisabled(false)
        const but4 = new MessageButton().setCustomId(`${message.guildId}skip`).setEmoji(`<:next:1122903011786760274>`).setStyle('SECONDARY').setDisabled(false)
        const but1 = new MessageButton().setCustomId(`${message.guildId}voldown`).setLabel(`Volume Down`).setStyle('PRIMARY').setDisabled(false)
        const but5 = new MessageButton().setCustomId(`${message.guildId}volup`).setLabel(`Volume Up`).setStyle('PRIMARY').setDisabled(false)

        const row = new MessageActionRow().addComponents(but1, but2, but3, but4, but5)

        await message.edit({ content: "**Connect to a voice channel and enqueue songs.**\n\n", components: [row] }).catch(() => { });

    }
};