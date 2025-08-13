const { MongoClient } = require('mongodb');
let client;
let db;

async function connectdb() {
    if (db) return db; 

    const uri = process.env.MONGO_URI; 
    client = new MongoClient(uri);

    try {
        await client.connect();
        db = client.db("surveydb"); 
        console.log(" Connected to MongoDB Atlas");
        return db;
    } catch (err) {
        console.error(" MongoDB connection failed", err);
        process.exit(1);
    }
}

async function savesurveydata(data) {
    try {
        const database = await connectdb();
        const collection = database.collection("responses");
        await collection.insertOne(data);
        return true;
    } catch (err) {
        console.error(" Error saving data", err);
        return false;
    }
}

module.exports = { connectdb, savesurveydata };
