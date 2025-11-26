const {nanoid} = require('nanoid');

module.exports= function idMaker(url){
    const id = nanoid(8);
    return id;
}