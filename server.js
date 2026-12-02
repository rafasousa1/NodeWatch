const express = require('express')
const os = require('node:os')
const client = require('prom-client')

const app = express()

client.collectDefaultMetrics()

app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType)
    res.end(await client.register.metrics())
})

app.get('/health', (req, res) => {
    res.status(200).json({
        status: "Healthy",
        time_stamp: new Date().toISOString()
    })
})

app.get('/system', (req, res) => {
    res.json({ 
        os: os.platform(),
        machine: os.machine(),
        hostname: os.hostname(),
        arch: os.arch(),
        uptime: os.uptime()
    })
})

app.get('/memory', (req, res) => {
    const toMb = (bytes) => (bytes / (1024 * 1024)).toFixed(2)
    const total_mem = toMb(os.totalmem())
    const free_mem = toMb(os.freemem())

    res.json({
        total_mem,
        free_mem
    })
})

app.listen(3333, () => console.log("Server on!"))