import {City} from '@/types/City'
import React, {useEffect} from 'react'
import {CityItem} from './types'

function useCities({cities}: {cities: City[]}) {
  const [cityItems, setItems] = React.useState<CityItem[]>([])

  useEffect(() => {
    if (cities.length === cityItems.length) {
      return
    }

    const items: CityItem[] = cities.map(city => {
      return {
        city,
        weather: 'Sunny',
      }
    })
    setItems(items)
  }, [cities, cityItems.length])

  const featchWeatherForCity = React.useCallback(async (city: City) => {}, [])

  return {cityItems, featchWeatherForCity}
}

export default useCities
