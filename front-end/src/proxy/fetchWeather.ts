import {WEATHER_API, WEATHER_KEY} from '@/constant'
import example from './example.json'

async function fetchWeather(cityName: string) {
  // const requestUrl = `${WEATHER_API}/data/2.5/weather?q=${cityName}&appid=${WEATHER_KEY}&units=metric`

  return example
  /*
  return fetch(requestUrl).then(res => {
    if (!res.ok) {
      throw new Error('Failed to fetch weather data')
    }
    return res.json()
  }) */
}

export default fetchWeather
