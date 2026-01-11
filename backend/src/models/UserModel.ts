import {prisma} from '../prisma.ts'
import {Prisma} from '@prisma/client'

export const UserModel = {
  findAll: () => prisma.user.findMany(),

  findById: (id: number) => prisma.user.findUnique({where: {id}}),

  create: (data: Prisma.UserCreateInput) => prisma.user.create({data}),

  delete: (id: number) => prisma.user.delete({where: {id}}),
}
