require('dotenv').config();
const dbconnection = require('./config/connection');
const app = require('./app');


const serverstart = async(req,res) => {
    try {
        dbconnection();
        const PORT = process.env.PORT || 6666;
        app.listen(PORT,()=>{
            console.log('server connected http://localhost:'+PORT);
        });
    } catch (error) {
        console.log("error : "+error);
    }
}
serverstart();
