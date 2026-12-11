import express from 'express';
import noteRoutes from './routes/noteRoutes.js'
import { connectDb } from './config/db.js';
import dotenv from 'dotenv'
import rateLimiter from './middleware/rateLimiter.js';
import cors from "cors";
import path from 'path'

const app = express();
const PORT = process.env.PORT || 3001;

const __dirname = path.resolve()

dotenv.config()



// needed middleware if we wanted to access the title and content from the schema
// allows us to get access to the json body 
// allws us to have access to the title and content whcih is what we send to the json body, cant access by default
app.use(express.json()) // will parse the json body
// allows every request from every single url 
// u can pass in where specifically add in your frontend url by using origin
if (process.env.NODE_ENV !== "production") {
    app.use(cors({
        origin: 'http://localhost:5173',
    })
    );
}
app.use(rateLimiter)
// simple custom middle ware
// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} and the req url is ${req.url} `)
//     next(); 
// })

app.use('/api/notes', noteRoutes);

// saying serve our optimized react app, serve as a static assest
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })

}


connectDb().then(() => {
    app.listen(PORT, () => {
        console.log('server on port', PORT)
    });
});

