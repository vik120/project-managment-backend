import express from "express";
import cors from "cors";

const app = express();

app.use(
    express.json({limit: "16kb"})
)

app.use(
    express.urlencoded({extended: true, limit: "16kb"}) 
)

app.use(
    express.static("public")
)

// CORS configuration
app.use(cors(
    {
      origin:  process.env.CORS_ORIGIN?.split(",") || "https://localhost:5173/",
      credentials: true,
      method: ["GET", "POST", "PATCH", "DELETE", "OPTIONS", "PUT"],
      allowHeaders: ["Content-Type", "Authorization"],
    }
))

import healthcheckRoutes from './routes/healthcheck.routes.js';
app.use('/api/v1/healthcheck', healthcheckRoutes);

// app.get('/', (req, res) => {
//     console.log('application running');
//     res.send('hello world');
// });

// app.get('/instagram', (req, res) => {
//     res.send('it is instagram page');
// })


export default app;