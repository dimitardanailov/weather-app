import {CityModel} from '../models/CityModel'
import {Request, Response} from 'express'

export class Cities {
  getCities = async (_req: Request, res: Response) => {
    const cities = await CityModel.findAll()

    res.json({
      cities,
    })
  }
}
