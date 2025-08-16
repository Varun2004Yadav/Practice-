import { Client} from "pg";

const pgClient = new Client("postgresql://neondb_owner:npg_Y8MbvOwJ3xUP@ep-shiny-truth-a7a6to4e-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require")

// const pgClient = new Client({
//     user: "neondb_owener",
//     password: "npg_Y8MbvOwJ3xUP",
//     port: 5432,
//     host: "ep-shiny-truth-a7a6to4e-pooler.ap-southeast-2.aws.neon.tech",
//     database:"neondb",
//     ssl: true
// })

async function main(){
    pgClient.connect();
    const response = await pgClient.query(`SELECT * FROM users;`);
    console.log(response);
}
main();
