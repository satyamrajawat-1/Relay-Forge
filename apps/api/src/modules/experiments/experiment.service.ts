import {ExperimentModel} from "./experiment.model.js"
import type {CreateExperimentInput} from "@relayforge/contracts"
import mongoose from "mongoose"
import {AppError} from "../../utils/app-error.js"



const createExperiment = async(input:CreateExperimentInput) => {
    const experiment = await ExperimentModel.create(input)
    return experiment
}

const listExperiments = async() => {
    const experiments = await ExperimentModel.find().sort({createdAt:-1})
    return experiments
}

const getExperimentById = async(id:string) => {
    if(!mongoose.isValidObjectId(id)){
        throw new AppError(400, "INVALID_ID",`Invalid experiment id: ${id}`)
    }
    const experiment = await ExperimentModel.findById(id)
    if(!experiment){
        throw new AppError(404, "NOT_FOUND", `Experiment not found: ${id}`)
    }
    return experiment
}

export {
    createExperiment,
    listExperiments,
    getExperimentById
}
