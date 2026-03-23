import {MongoClient} from 'mongodb';

const uri = process.env.MONGODB_URI;
console.log("Mongodb uri :: ",uri);

let dbConnection;

export const connectDb = async(cb)=>{
    const client = new MongoClient(uri);
    try {
        await client.connect();
        console.log("Mongodb connected successfully :: ")
        
        // Specify the database to use
    dbConnection = client.db('sample_mflix');
    // Specify the collection to use
    // const collection = database.collection('sample_mflix');

    return cb();
    } catch (error) {
        console.log("Error while connecting to remote Database :: ",error);
        //we don't want anything to work if db is not working
        return cb(error)
        // process.exit(1);
    }
}

export const getDb=()=>dbConnection