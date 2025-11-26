const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema(
    {
        ShortId:{
            type:String,
            required:true,
            unique:true
        },
        website_redirect:{
            type:String,
            required:true,
            unique:true
        },
        visitedHistory:[
            {
                vistitedHistory:{
                    type:Number,
                    required:true,
                    default:Date.now,
                },
            },
        ],
        requestedBy:{
            type:String,
            required:true,
        }
    }
)

const links = mongoose.model('links',urlSchema);

module.exports = links;