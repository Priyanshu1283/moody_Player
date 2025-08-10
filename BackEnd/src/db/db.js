const { default: mongoose } = require('mongoose');
const mongoode = require('mongoose');

function connectDB(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("connect to MongoDB")
    })
    .catch((err)=>{
        console.log('Error connecting to mongoDb ', err)
    })
}
module.exports = connectDB