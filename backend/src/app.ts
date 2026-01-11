import express, {Express} from 'express'

import 'dotenv/config'

import cors from 'cors'

import {health} from './routes'

import {Cities} from './controllers/city.controller'

const citiesController = new Cities()

const app: Express = express()

const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://127.0.0.1',
  ],
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: 'Content-Type,Authorization',
}
app.use(cors(corsOptions))

app.use(express.json())

app.get('/health', health)

app.get('/cities', citiesController.getCities)

export default app
