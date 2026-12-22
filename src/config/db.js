const mongoose = require("mongoose")

function connectTODB (){
    mongoose.connect(process.env.MONGO_URI)

    .then(()=>{
        console.log("Server is connected To Db");
    })

    .catch((err)=>{
        console.log("Database Error:", err.message);
        process.exit(1);
    })
}

module.exports = connectTODB