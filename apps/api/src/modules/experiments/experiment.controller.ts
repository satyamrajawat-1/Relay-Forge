import type {Request, Response} from "express"
import {createExperiment, listExperiments, getExperimentById} from "./experiment.service.js"
import {AppError} from "../../utils/app-error.js"
import {createExperimentSchema} from "@relayforge/contracts"

const createExperimentHandler = async(req:Request, res:Response) => {
    if(!req.body){
        throw new AppError(400, "INVALID_REQUEST", "Request body is required")
    }
    const input = createExperimentSchema.parse(req.body)
    const experiment = await createExperiment(input)
    res.status(201).json({success: true, data: experiment})
}

const listExperimentsHandler = async(_req:Request, res:Response) => {
    const experiments = await listExperiments()
    res.status(200).json({success: true, data: experiments})
}

const getExperimentByIdHandler = async(req:Request<{id: string}>, res:Response) => {
    const {id} = req.params
    if(!id){
        throw new AppError(400, "INVALID_REQUEST", "Experiment id is required")
    }
    const experiment = await getExperimentById(id)
    res.status(200).json({success: true, data: experiment})
}

export {
    createExperimentHandler,
    listExperimentsHandler,
    getExperimentByIdHandler
}