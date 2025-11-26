const mongoose = require('mongoose');

module.exports=async function connectMongo(url){
   return mongoose.connect(url);
}

