type City = {
  id: number
  name: string
}

const cities: City[] = [
  {id: 1, name: 'New York'},
  {id: 2, name: 'Los Angeles'},
  {id: 3, name: 'Chicago'},
]

export const CityModel = {
  // TODO - implement with prisma in stage 2
  findAll: async (): Promise<City[]> => {
    return cities
  },
  createCity: () => {},
}
