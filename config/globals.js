require ('dotenv').config();
//Global configurations object 
const configurations = {
    //todo add configurations string
    connectionStrings:{
        MongoDB:process.env.CONNECTION_STRING_MONGODB
    }
};

//Export the configurations object for use in other modules 
module.exports = configurations;