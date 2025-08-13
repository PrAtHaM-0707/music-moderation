const {
  Message,
  MessageEmbed,
  Client,
  TextChannel,
  MessageButton,
  MessageActionRow,
} = require("discord.js");
const db = require("../schema/setup");
const { convertTime } = require("./convert");

/**
 *
 * @param {TextChannel} channel
 * @param {String} args
 */

async function oops(channel, args) {
  try {
    let embed1 = new MessageEmbed().setColor("RED").setDescription(`${args}`);

    const m = await channel.send({
      embeds: [embed1],
    });

    setTimeout(async () => await m.delete().catch(() => {}), 12000);
  } catch (e) {
    return console.error(e);
  }
}

/**
 *
 * @param {String} query
 * @param {Player} player
 * @param {Message} message
 * @param {Client}  client
 */

function neb(embed, player, client) {
  return embed
    .setDescription(
      `[${player.current.title}](${client.config.links.support}) • \`[ ${
        player.current.isStream
          ? "[**◉ LIVE**]"
          : convertTime(player.current.length)
      } ]\``
    )
    .setImage(client.config.links.bg)
    .setFooter({
      text: `Requested by ${player.current.requester.tag}`,
      iconURL: player.current.requester.displayAvatarURL({ dynamic: true }),
    });
}

/**
 *
 * @param {String} query
 * @param {Player} player
 * @param {Message} message
 * @param {Client}  client
 */

async function playerhandler(query, player, message) {
  let m;
  const emojiaddsong = message.client.emoji.addsong;
  const emojiplaylist = message.client.emoji.playlist;
  let d = await db.findOne({ Guild: message.guildId });
  let n = new MessageEmbed().setColor(message.client.embedColor);

  try {
    if (d) m = await message.channel.messages.fetch(d.Message, { cache: true });
  } catch (e) {}

  if (!message.guild.me.voice.channel || player.state !== "CONNECTED")
    player = await message.client.manager.createPlayer({
      guildId: message.guild.id,
      voiceId: message.member.voice.channel.id,
      textId: message.channel.id,
      deaf: true,
    });

  const result = await player.search(query, message.author);
  if (!result.tracks.length)
    return message.reply({ content: "No result was found" });
  const tracks = result.tracks;
  if (result.type === "PLAYLIST")
    for (let track of tracks) player.addSong(track);
  else player.addSong(tracks[0]);
  if (!player.current) player.play();
  return message.channel
    .send(
      result.type === "PLAYLIST"
        ? {
            embeds: [
              new MessageEmbed()
                .setColor(message.client.embedColor)
                .setDescription(
                  `${emojiplaylist} Queued ${tracks.length} from ${result.playlistName}`
                ),
            ],
          }
        : {
            embeds: [
              new MessageEmbed()
                .setColor(message.client.embedColor)
                .setDescription(
                  `${emojiaddsong} Queued [${tracks[0].title}](${message.client.config.links.support})`
                ),
            ],
          }
    )
    .then((a) => setTimeout(async () => await a.delete().catch(() => {}), 5000))
    .catch(() => {});
}

/**
 *
 * @param {String} msgId
 * @param {TextChannel} channel
 * @param {Player} player
 * @param {import("erela.js").Track} track
 * @param {Client} client
 */

async function trackStartEventHandler(msgId, channel, player, track, client) {
  try {
    let icon =
      `${track.thumbnail ? track.thumbnail : `none`}` || client.config.links.bg;

    let message;
    try {
      message = await channel.messages.fetch(msgId, { cache: true });
    } catch (error) {}

    if (!message) {
      let embed1 = new MessageEmbed()
        .setColor(client.embedColor)
        .setDescription(
          `[${track.title}](${client.config.links.support}) - \`[ ${
            track.isStream ? "[**◉ LIVE**]" : convertTime(player.current.length)
          } ]\``
        )
        .setImage(icon)
        .setFooter({
          text: `Requested by ${player.current.requester.tag}`,
          iconURL: player.current.requester.displayAvatarURL({ dynamic: true }),
        });

      const but3 = new MessageButton()
        .setCustomId(`${guild.id}pause`)
        .setEmoji(`<:square:1122903050999300128>`)
        .setStyle("SECONDARY")
        .setDisabled(false);
      const but2 = new MessageButton()
        .setCustomId(`${guild.id}previous`)
        .setEmoji(`<:previous:1122902964659556463>`)
        .setStyle("SECONDARY")
        .setDisabled(false);
      const but4 = new MessageButton()
        .setCustomId(`${guild.id}skip`)
        .setEmoji(`<:next:1122903011786760274>`)
        .setStyle("SECONDARY")
        .setDisabled(false);
      const but1 = new MessageButton()
        .setCustomId(`${guild.id}voldown`)
        .setLabel(`Volume Down`)
        .setStyle("SECONDARY")
        .setDisabled(false);
      const but5 = new MessageButton()
        .setCustomId(`${guild.id}volup`)
        .setLabel(`Volume Up`)
        .setStyle("SECONDARY")
        .setDisabled(false);

      const row = new MessageActionRow().addComponents(
        but4,
        but2,
        but1,
        but3,
        but5
      );

      return await db.findOneAndUpdate(
        { Guild: channel.guildId },
        { Message: m.id }
      );
    } else {
      let embed2 = new MessageEmbed()
        .setColor(message.client.embedColor)
        .setDescription(
          `[${track.title}](${client.config.links.support}) - \`[ ${
            track.isStream ? "[**◉ LIVE**]" : convertTime(player.current.length)
          } ]\``
        )
        .setImage(icon)
        .setFooter({
          text: `Requested by ${player.current.requester.tag}`,
          iconURL: player.current.requester.displayAvatarURL({ dynamic: true }),
        });

      await message.edit({
        content: "__**Join a voice channel and queue songs by name**__\n",
        embeds: [embed2],
      });
    }
  } catch (error) {
    return console.error(error);
  }
}
/**
 *
 * @param {ButtonInteraction} int
 * @param {String} args
 * @param {Client} client
 */

async function buttonReply(int, args, client) {
  if (int.replied) {
    await int.editReply({
      embeds: [
        new MessageEmbed()
          .setColor(int.client.embedColor)
          .setAuthor({
            name: int.member.user.tag,
            iconURL: int.member.user.displayAvatarURL(),
          })
          .setDescription(args),
      ],
    });
  } else {
    await int.followUp({
      embeds: [
        new MessageEmbed()
          .setColor(int.client.embedColor)
          .setAuthor({
            name: int.member.user.tag,
            iconURL: int.member.user.displayAvatarURL(),
          })
          .setDescription(args),
      ],
    });
  }

  setTimeout(async () => {
    if (int && !int.ephemeral) {
      await int.deleteReply().catch(() => {});
    }
  }, 2000);
}

module.exports = {
  playerhandler,
  trackStartEventHandler,
  buttonReply,
  oops,
};
