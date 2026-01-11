'use client'

import TextInput from '@/components/TextInput'
import useHomePage from './useHomePage'

import styles from './HomePage.module.css'
import Button from '@/components/Button'
import Cities from '@/components/Cities'

export default function HomePage() {
  const {cityName, setCityName, saveCityName, cities, fetchCities} =
    useHomePage()

  return (
    <section className={styles.container}>
      <TextInput value={cityName} onChange={setCityName} />

      <Button label="Fetch Weather" onClick={saveCityName} />

      <Button label="Fetch Cities" onClick={fetchCities} />

      <Cities cities={cities} />
    </section>
  )
}
