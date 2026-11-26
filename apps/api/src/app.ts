import express from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";

const app = express();
app.use(express.json({"limit":"1mb"}));




app.get("/health",(req,res)=>{
    res.status(200).json({status:"ok" , service:"relayForge-api"});
});
app.use(notFoundHandler);
app.use(errorHandler);


export{app};