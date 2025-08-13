const { Discord, MessageEmbed, MessageActionRow, MessageButton } = require('discord.js');

const rexxy = '166692371981926400';
const coco = '166692371981926400'; 
const yuvi = '166692371981926400'; 
const detrox = '166692371981926400';
const bhavi = '166692371981926400';
const ankush = '166692371981926400';
const karma = '166692371981926400';

module.exports = {
  name: 'profile',
  category: 'Information',
  aliases: ['badges'],
  description: 'gives avatar of user',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  voteOnly: true,
  execute: async (message, args, client, prefix) => {

        var support = client.config.links.support;
    
    let user = message.mentions.users.first() || client.users.cache.get(args[0]) || message.author;
     let badge = [""]
    
if (user.id === '1001151718635085957') { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("**<:icons_owner:1049670762170167377>  • Creator**");
}

    if (user.id === rexxy ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:4E_crown:1046292079862612118>** • Owner**");
}

    if (user.id === karma ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:4E_crown:1046292079862612118>** • Owner**");
}

    if (user.id === coco ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:4E_crown:1046292079862612118>** • Owner**");
}
    
if (user.id === '' ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:day:1040683919416238131> ** • Staff**");
}

if (user.id === rexxy ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • VIP**");
}

if (user.id === bhavi ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • VIP**");
}

if (user.id === ankush ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • VIP**");
}

if (user.id === coco ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • VIP**");
}

    if (user.id === rexxy ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • Friend**");
}

    if (user.id === coco ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:fl_friend:1041217944249708665>** • Friend**");
}

    if (user.id === bhavi ) { // PUT THE BOT DEVELOPER ID HERE TO SHOW DEVELOPER BADGE
    badge.push("<:fl_friend:1041217944249708665>** • Friend**");
}
    
if (user.id === rexxy ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • Supporter**");
}

if (user.id === karma ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • Supporter**");
}

if (user.id === coco ) { // PUT THE BOT STAFF ID HERE TO SHOW STAFF BADGE
    badge.push("<:SA_Donator:1044975619148107836>** • Supporter**");
}

// YOU MAY ADD MORE LINES IF YOU WANT OR YOU MAY 
const badges = badge.join(` `) ? `${badge.join('\n')} ` :  `Oops! Looks Like You Don't Have Any Type Of Badge To Be Displayed! You Can Get One By Joining Our [Support Server](${support})`;
// ITS EMBED LINE 
const embed = new MessageEmbed()
.setAuthor(`${user.tag}`, user.displayAvatarURL({dynamic: true}))
    .addFields(
        { name: `Badges`, value: `${badges}`, inline: false },
    )
    .setThumbnail(user.avatarURL())
    .setTimestamp()
.setColor(`#2f3136`)
// SENDING MESSAGE
message.channel.send({embeds: [embed]})
  
},

};                                                          