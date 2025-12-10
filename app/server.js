const express = require('express')
const client = require('prom-client')
const app = express()

// 1. Create a Registry to hold metrics
const register = new client.Registry()

// 2. Add default metrics (like Node.js memory usage, event loop lag, etc.)
client.collectDefaultMetrics({ register })

// 3. Create a custom metric (e.g., counter for requests)
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
})
register.registerMetric(httpRequestCounter)

// Middleware to count requests
app.use((req, res, next) => {
  res.on('finish', () => {
    httpRequestCounter.inc({
      method: req.method,
      route: req.path,
      status: res.statusCode,
    })
  })
  next()
})

// 4. Expose the /metrics endpoint for Prometheus to scrape
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType)
  res.send(await register.metrics())
})

app.get('/', (req, res) => {
  res.send('Hello World! Refresh me to generate metrics.')
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})
