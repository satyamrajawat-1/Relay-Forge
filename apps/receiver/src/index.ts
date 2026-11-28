import express from 'express'


const app = express()
app.use(express.json({"limit":"1mb"}))

app.use((req, res, next) => {
    console.log(`Request received: ${req.method} ${req.url} at ${new Date().toDateString()} ${new Date().toLocaleTimeString()}`);
    next();
})

app.get('/health', (_req, res) => {
    res.status(200).json({status: "ok", service: "relayForge-receiver"});
})

app.post('/webhooks/ok', (_req, res) => {
    res.status(200).json({success: true, message: "Ok Webhook received"});
})

app.post('/webhooks/fail-500', (_req, res) => {
    res.status(500).json({success: false, message: "Failed to process webhook"});
})

app.post('/webhooks/slow', (req, res) => {
    const parsedDelay = Number(req.query.delay);
    const delayMs = Number.isNaN(parsedDelay) ? 10000 : parsedDelay;
    setTimeout(() => {
        res.status(200).json({success: true, message: "Slow Webhook received after delay"});
    }, delayMs);
})

app.post('/webhooks/flaky', (req, res) => {
    const parsedRate = Number(req.query.failRate);
    const failRate = Number.isNaN(parsedRate) ? 0.5 : parsedRate;
    const random = Math.random();
    if (random < failRate) {
        res.status(500).json({success: false, message: "Flaky Webhook failed"});
    } else {
        res.status(200).json({success: true, message: "Flaky Webhook succeeded"});
    }
});

const PORT = process.env.RECEIVER_PORT || 5000
app.listen(PORT, () => {
    console.log(`Receiver service is running on port ${PORT}`);
})

