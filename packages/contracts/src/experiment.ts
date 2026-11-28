import {z} from 'zod'

export const experimentStatusSchema = z.enum(['draft','running','completed','failed'])
export const backoffStrategySchema = z.enum(['exponential','linear','constant'])
export const retryPolicySchema = z.object({
    maxAttempts : z.number().int().min(1).max(10).default(3),
    backoffStrategy : backoffStrategySchema.default('exponential'),
    initialDelayMs : z.number().int().min(0).max(60000).default(1000),
})
export const createExperimentSchema = z.object({
    name : z.string().trim().min(1).max(100),
    description : z.string().max(500).optional(),
    targetUrl : z.url(),
    payload : z.record(z.string() , z.unknown()),
    timeoutMs : z.number().int().min(500).max(30000).default(5000),
    retryPolicy : retryPolicySchema.default({maxAttempts: 3, backoffStrategy: 'exponential', initialDelayMs: 1000}),
})

export type ExperimentStatus = z.infer<typeof experimentStatusSchema>
export type BackoffStrategy = z.infer<typeof backoffStrategySchema>
export type RetryPolicy = z.infer<typeof retryPolicySchema>
export type CreateExperimentInput = z.infer<typeof createExperimentSchema>