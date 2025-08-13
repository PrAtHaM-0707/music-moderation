require("dotenv").config();

module.exports = {
  token: process.env.TOKEN || '', // discord bot token
  prefix: process.env.PREFIX || ".", 
  ownerID: process.env.OWNERID || [''],//your discord id
  premiumID: process.env.PREMIUMID || [''],
  SpotifyID: process.env.SPOTIFYID || '', // spotify client id
  SpotifySecret: process.env.SPOTIFYSECRET || '', // spotify client secret
  mongourl: process.env.MONGO_URI || '', // MongoDb URL
  botlogs: {
    premiumLogChannel: ''
  },
  color: '#030303',
  mediancolor: '#030303',
  wrongcolor: '#030303',
  embedColor: process.env.COlOR || '#030303', // embed colour
  logs: process.env.LOGS || '', // Discord channel id 
  links: {
    support: process.env.SUPPORT || '',
    invite: process.env.INVITE || '',
    vote: process.env.VOTE || '',
    bg: process.env.BG || '',
    premium: [''],
    owners: ['']
  },

  nodes: [
    {
      url: process.env.NODE_URL || '',
      name: process.env.NODE_NAME || '',
      auth: process.env.NODE_AUTH || '',
      secure: parseBoolean(process.env.NODE_SECURE || 'false')
    },
  ],
};

function parseBoolean(value){
    if (typeof(value) === 'string'){
        value = value.trim().toLowerCase();
    }
    switch(value){
        case true:
        case "true":
            return true;
        default:
            return false;
    }
}
