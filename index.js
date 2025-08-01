const express =  require('express');
const app = express();

const PORT = 8000;

app.use('/api',require('./routers'));

app.listen(PORT,(err)=>{
    if(!err){
        console.log('server start');
        console.log('http://127.0.0.1:'+PORT);      
    }
})