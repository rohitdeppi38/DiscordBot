const {REST,Routes} = require('discord.js')

const commands = [{
    name:"ping",
    description:"Replies with Pong!",
},]

const rest = new REST({version:'10'}).setToken('Login token'); 

(async ()=>{
    try{
        console.log("started refreshing application (/) commands.")
        await rest.put(Routes.applicationCommands('Token_Id'),{body:commands});
        console.log("successfully reloaded application (/) commands.")
    }catch(error){
        console.error(error);
    }
})()