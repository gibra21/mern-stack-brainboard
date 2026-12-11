import express from 'express'; 
import noteRoutes from './routes/noteRoutes.js'
import { connectDb } from './config/db.js';
import dotenv from 'dotenv'
import rateLimiter from './middleware/rateLimiter.js';
import cors from "cors"; 

const app = express();
const PORT = process.env.PORT || 3001;

dotenv.config()



// needed middleware if we wanted to access the title and content from the schema
// allows us to get access to the json body 
// allws us to have access to the title and content whcih is what we send to the json body, cant access by default
app.use(express.json()) // will parse the json body
// allows every request from every single url 
// u can pass in where specifically add in your frontend url by using origin
app.use(cors({
    origin: 'http://localhost:5173',
})
);
app.use(rateLimiter)
// simple custom middle ware
// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} and the req url is ${req.url} `)
//     next(); 
// })

app.use('/api/notes', noteRoutes); 



connectDb().then(() => {
    app.listen(PORT, () => {
        console.log('server on port', PORT)
        });
    });

