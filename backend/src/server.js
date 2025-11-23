import express from 'express';
import path from 'path';
import { connectDB } from "./lib/db.js";
import {ENV} from './lib/env.js';
import cors from "cors";
import { serve } from "inngest/express";
import { inngest,functions} from './lib/inngest.js';

const app = express();

const __dirname = path.resolve()
//middlewares
app.use(express.json()); 
//Credential try mean== server allow browser to include cookies on request
app.use(cors({origin:ENV.CLIENT_URL,credentials:true}));

app.use("/api/inngest",serve({client:inngest,functions}))

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'api is running' });
});
app.get('/books', (req, res) => {
  res.status(200).json({ message: 'this is books endpoint' });
});

///make app ready for deploy
if (ENV.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  app.get('/{*any}', (req, res) => {
    res.sendFile(path.join(__dirname, '..','frontend','dist','index.html'));
  });
}

app.listen(ENV.PORT,() =>{ console.log('Server running on port :', ENV.PORT)
  connectDB();

});