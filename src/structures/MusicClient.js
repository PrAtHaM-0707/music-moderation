const { Client, Intents, Collection } = require("discord.js");
const Manager = require("kazagumo");
const { connect } = require('mongoose');
const { readdirSync } = require("fs");
const shoukakuOptions = require("../utils/options");
const { Api } = require("@top-gg/sdk");
Client.topgg = new Api("")
class MusicBot extends Client {
  constructor() {
    super({
      shards: "auto",
      allowedMentions: {
        parse: ["roles", "users", "everyone"],
        repliedUser: false
      },
      restRequestTimeout: 60_000,
      intents: Object.values(Intents.FLAGS)
    });
    this.commands = new Collection();
    this.slashCommands = new Collection();
    this.config = require("../config.js");
    this.owner = this.config.ownerID;
    this.prefix = this.config.prefix;
    this.embedColor = this.config.embedColor;
    this.aliases = new Collection();
    this.logger = require("../utils/logger.js");
    this.emoji = require("../utils/emoji.json");
    this.allEmojis = {
      x: ':x:',
      m: ':newspaper:',
      y: ':white_check_mark:'
    };
    this.premiumActivator = '<user_id>';
    if (!this.token) this.token = this.config.token;
    this.manager
    this._connectMongodb();
  }
  
  _loadPlayer() {
    const Spotify = {
      spotify: {
        clientId: this.config.SpotifyID,
        clientSecret: this.config.SpotifySecret
      },
      defaultSearchEngine: "youtube_music"
    };
    this.manager = new Manager(this, this.config.nodes, shoukakuOptions, Spotify);
    return this.manager;
  };
  _loadClientEvents() {
    readdirSync("./src/events/Client/").forEach(file => {
      const event = require(`../events/Client/${file}`);
      let eventName = file.split(".")[0];
      this.logger.log(`Loading Events Client ${eventName}`, "event");
      this.on(event.name, (...args) => event.run(this, ...args));

    });
  };
  /**
   * Node Manager Events 
   */
  _loadNodeEvents() {
    readdirSync("./src/events/Node/").forEach(file => {
      const event = require(`../events/Node/${file}`);
      let eventName = file.split(".")[0];
      this.logger.log(`Loading Events Lavalink  ${eventName}`, "event");
      this.manager.shoukaku.on(event.name, (...args) => event.run(this, ...args));
    });
  };
  /**
   * Player Manager Events
   */
  _loadPlayerEvents() {
    readdirSync("./src/events/Players/").forEach(file => {
      const event = require(`../events/Players/${file}`);
      let eventName = file.split(".")[0];
      this.logger.log(`Loading Events Players ${eventName}`, "event");
      this.manager.on(event.name, (...args) => event.run(this, ...args));
    });
  };
  /**
   * Import all commands
   */
  _loadCommands() {
    readdirSync("./src/commands/").forEach(dir => {
      const commandFiles = readdirSync(`./src/commands/${dir}/`).filter(f => f.endsWith('.js'));
      for (const file of commandFiles) {
        const command = require(`../commands/${dir}/${file}`);
        this.logger.log(`[ • ] Message Command Loaded: ${command.category} - ${command.name}`, "cmd");
        this.commands.set(command.name, command);
      }
    });
  };
  async _connectMongodb() {
    const dbOptions = {
      useNewUrlParser: true,
      autoIndex: false,
      connectTimeoutMS: 10000,
      family: 4,
      useUnifiedTopology: true,
    };
    await connect(this.config.mongourl, dbOptions);
    this.logger.log('[DB] DATABASE CONNECTED', "ready");
  }
  connect() {
    return super.login(process.env.TOKEN);
  };
};

 












module.exports = MusicBot;
