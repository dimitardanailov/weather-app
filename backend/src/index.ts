import app from './app'

const port = process.env.PORT || 8000

app.listen(port, async () => {
  console.log(`[server]: Server is running at http://localhost:${port}`)
})

export default app
