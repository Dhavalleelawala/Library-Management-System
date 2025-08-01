const { default: mongoose } = require("mongoose");

const db = async()=>{
    try {
        await mongoose.connect();
        console.log('database');
        
    } catch (error) {
        
    }
}