const { Client,GatewayIntentBits } = require('discord.js');
const mongodb = require('./connect');
mongodb.ConnectMongo('mongodb://localhost:27017/forDiscordBot').then(()=>{
    console.log("succesfully connected the Mongo database");
}).catch(error=>{
    console.error(error);
});

const client = new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent]});

client.on("messageCreate",message=>{
    if(message.author.bot) return;
    if(message.content.startsWith("create")){
        const url = message.content.split("create")[1];
        
        return message.reply({
            content:"Generating short Id for "+ url,
        })
    }
    message.reply("hello from bot");
    console.log(message.content);
})

client.on("interactionCreate",(interection)=>{
    console.log(interection);
    interection.reply("pong !!");
})

client.login('login Id');
