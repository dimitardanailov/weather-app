import fetchWeather from '@/proxy/fetchWeather'
import React from 'react'
import fetchCitiesAPI from '@/proxy/fetchCitiesAPI'
import {City} from '@/types/City'

function useHomePage() {
  const [cityName, setCityName] = React.useState<string>('')
  const LIMIT_CHARACTERS = 3
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const [cities, setCities] = React.useState<City[]>([])

  const fetchData = React.useCallback(async () => {
    if (cityName.length < LIMIT_CHARACTERS) {
      return
    }

    const response = await fetchWeather(cityName)
    console.log('Weather data:', response)
  }, [cityName])

  const saveCityName = async () => {
    console.log('New city name:', cityName)
  }

  const fetchCities = async () => {
    setLoading(true)

    try {
      const fetchedCities = await fetchCitiesAPI()
      setCities(fetchedCities)
    } catch (error) {
      setError((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return {
    cityName,
    setCityName,
    saveCityName,
    fetchData,
    fetchCities,
    cities,
    loading,
  }
}

export default useHomePage
