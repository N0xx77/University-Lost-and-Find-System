import { Sequelize } from "sequelize";
import { DATABASE_URL } from "../config/env.js";

const sequelize = new Sequelize(DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }
})

const connectToDatabase = async () => {
    try{
        await sequelize.authenticate();
        console.log("Connected to database");
    }
    catch(error){
        console.error("Error Connecting to the Database", error.message);
        process.exit(1);
    }
}

export default connectToDatabase;