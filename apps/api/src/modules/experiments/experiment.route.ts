import {Router} from 'express';
import {createExperimentHandler, listExperimentsHandler, getExperimentByIdHandler} from "./experiment.controller.js"


const route = Router();
route.post("/", createExperimentHandler);
route.get("/", listExperimentsHandler);
route.get("/:id", getExperimentByIdHandler);

export default route;