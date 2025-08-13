const { MessageEmbed, MessageActionRow, MessageSelectMenu, ActionRowBuilder, ButtonBuilder, ButtonStyle,MessageButton } = require('discord.js');

module.exports = {
  name: 'help',
  category: 'Information',
  aliases: ['h'],
  description: 'Return all commands, or one specific command',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  execute: async (message, args, client, prefix) => {


    
    const embed = new MessageEmbed()
      .setAuthor({ name: `${client.user.username}`, iconURL: client.user.displayAvatarURL(), url: 'https://discord.com/api/oauth2/authorize?client_id=1169120066399387678&permissions=8&scope=bot%20applications.commands'})
      .setDescription('<:white_music:1155449378778132621>**__What Is Muzic__<a:muzic_question:1155053154841411584>**\n\`A True Definition of a Best Music Bot With Many Awesome Features, Buttons,  and Customisable Settings\`\n\n<a:pompi_pink_arrow:1120331144387383326> **Prefix for this server is: \` . \`**\n<a:pompi_pink_arrow:1120331144387383326> **Total Commands: \`${client.commands.size}\`**')

      .addFields(
        { name: '__Modules__', value: '**> <:automod:1122914900843438203> Moderation\n> <:music:1122915629071081566> Music\n> <:giveaways:1123292422638682222> Giveaways**', inline: true },
        { name: '__Extra Modules__', value: '**> <:info:1122916508796977202> Information\n> <:settings:1122916363384651866> Setting\n> <:award:1122916466346426379> Utility**', inline: true },
        { name: '__Links__', value: '**> [Support Server](https://discord.gg/) | [Vote Me](https://top.gg/bot/)**', inline: false }
      )
      
      .setColor(client.embedColor)

    const row = new MessageActionRow()
      .addComponents(
        new MessageSelectMenu()
          .setCustomId('helpop')
          .setMinValues(1)
          .setMaxValues(1)
          .setPlaceholder('Nothing Selected')
          .addOptions([
            {
              label: 'Music',
              value: 'music',
              emoji: '<:Music:1117021533290889307>',
            },
            {
              label: 'Filters',
              value: 'filters',
              emoji: '<:Filters:1117022051715264603>',
            },
            {
              label: ' Moderation',
              value: 'moderation',
              emoji: '<:Moderater:1127123024429195285>',
            },
            {
              label: ' Info',
              value: 'info',
              emoji: '<:Information:1117022807931506708>',
            },
            {
              label: 'Settings',
              value: 'settings',
              emoji: '<:Settings:1117022600695119922>',
            },
            {
              label: 'Home',
              value: 'home',
              emoji: '<:Home:1117021379791966318>',
            }
          ])
      );

let r2 = new MessageActionRow().addComponents(
            new MessageButton().setStyle(`DANGER`).setCustomId(`lol1`).setEmoji(`<:backward:1062834940015820912>`),
            new MessageButton().setStyle(`DANGER`).setCustomId(`lol2`).setEmoji(`<:g_left:1062834990913704056>`),
            new MessageButton().setStyle(`DANGER`).setCustomId(`lol3`).setEmoji(`<:d_home:1062832533894602762>`),
            new MessageButton().setStyle(`DANGER`).setCustomId(`lol4`).setEmoji(`<:g_right:1062835483517927524>`),
            new MessageButton().setStyle(`DANGER`).setCustomId(`lol5`).setEmoji(`<:forward:1062834909594521690>`)
        );


 const m = await message.reply({ embeds: [embed], components: [row] })

    const row2 = new MessageActionRow()
      .addComponents(
        new MessageSelectMenu()
          .setCustomId('disable_h')
          .setDisabled(true)
          .setPlaceholder(`Timed Out, Use ${prefix}help`)
          .addOptions([
            {
              label: 'Music',
              value: 'music',
              emoji: '1117021533290889307',
            },
            {
              label: 'Filters',
              value: 'filters',
              emoji: '1117022051715264603',
            },
            {
              label: ' Moderation',
              value: 'moderation',
              emoji: '1127123024429195285',
            },
            {
              label: ' Info',
              value: 'info',
              emoji: '1117022807931506708',
            },
            {
              label: 'Settings',
              value: 'settings',
              emoji: '1117022600695119922',
            },
            {
              label: 'Home',
              value: 'home',
              emoji: '1117021379791966318',
            }
          ])
      )


    const collector = m.createMessageComponentCollector({
      filter: (b) => {
        if (b.user.id === message.author.id) return true;
        else {
          b.reply({
            ephemeral: true,
            content: `Hey! its not your session. Please use ${prefix}help.`,
          });
          return false;
        }
      },
      componentType: "SELECT_MENU",
      time: 600000,
      idle: 600000 / 2,
    });
    collector.on('end', async () => {
      if (!m) return;
      return m.edit({ components: [row2] }).catch(() => { });
    });

    collector.on("collect", (interaction) => {
      if (!interaction.deferred) interaction.deferUpdate();
      const options = interaction.values[0];
      let _commands;

      if (options === 'music') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Music')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Music Commands')
          .setThumbnail('https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587')
          .setFooter({ text: `Thanks For Choosing robi!`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'moderation') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Moderation')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription("\`ban`, `kick`, `timeout`, `unban`, `untimeout\`")
          .setTitle('Moderation Commands')
          .setThumbnail('https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587')
          .setFooter({
        text: `Thanks For Choosing robi!`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'settings') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Settings')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Settings Commands')
          .setThumbnail('https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587')
          .setFooter({
        text: `Thanks For Choosing robi!`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'info') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Information')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Information Commands')
          .setThumbnail('https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587')
          .setFooter({
        text: `Thanks For Choosing robi!`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
        if (options === 'filters') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Filters')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Filters Commands')
          .setThumbnail('https://images-ext-2.discordapp.net/external/BEThPeIxfCXAl7RuBTb9Soe-u9-UI96FL4CSRy0uYxw/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/1079032593472831610/1f5db6996e22797ea9c86bd1c600a94d.png?width=587&height=587')
          .setFooter({
        text: `Thanks For Choosing robi!`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'home') {
        if (!m) return;
        return m.edit({
          embeds: [embed],
          components: [row],
        });
      }
    }
    )

  },
};