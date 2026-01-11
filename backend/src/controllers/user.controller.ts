import {Request, Response} from 'express'

export const getUsers = async (_req: Request, res: Response) => {
  const users = await UserModel.findAll()

  res.json(users)
}

export const createUser = async (req: Request, res: Response) => {
  const user = await UserModel.create(req.body)

  res.status(201).json(user)
}
