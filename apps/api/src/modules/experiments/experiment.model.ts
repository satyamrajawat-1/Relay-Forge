import type { ExperimentStatus, RetryPolicy } from "@relayforge/contracts"
import mongoose, { Schema } from "mongoose"
export interface IExperiment {
    name:string
    description?:string|undefined
    targetUrl:string
    payload:Record<string,unknown>
    timeoutMs:number
    retryPolicy:RetryPolicy
    experimentStatus:ExperimentStatus
    createdAt: Date
    updatedAt: Date
}

const retryPolicySubSchema = new Schema<RetryPolicy>(
    {
        maxAttempts: { type: Number, required: true, min: 1, max: 10, default: 3 },
        backoffStrategy: { type: String, required: true, enum: ['exponential', 'linear', 'constant'], default: 'exponential' },
        initialDelayMs: { type: Number, required: true, min: 0, max: 60000, default: 1000 },
    },
    { _id: false }
);

const experimentSchema = new Schema<IExperiment>(
    {
        name : {type:String, required:true, trim:true, minlength:1, maxlength:100},
        description : {type:String, required:false, maxlength:500},
        targetUrl : {type:String, required:true},
        payload : {type:Schema.Types.Mixed, required:true},
        timeoutMs : {type:Number, required:true, min:500, max:30000, default:5000},
        retryPolicy : {
            type:retryPolicySubSchema, required:true,},
        experimentStatus : {type:String, required:true, enum:['draft', 'running', 'completed', 'failed'] , default:'draft'},
    },
    {
        timestamps:true
    }
)

export const ExperimentModel = mongoose.model<IExperiment>('Experiment', experimentSchema)