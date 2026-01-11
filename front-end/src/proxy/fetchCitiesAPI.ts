import {BACKEND_ENDPOINT} from '../constant'
import {City} from '../types/City'

const fetchCitiesAPI = async () => {
  const citiesENDPOINT = `${BACKEND_ENDPOINT}/cities`

  const response = await fetch(citiesENDPOINT)
  const data = await response.json()
  console.log('Fetched cities:', data)

  const cities: City[] = data.cities

  return cities
}

export default fetchCitiesAPI
