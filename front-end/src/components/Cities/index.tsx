import React from 'react'

import styles from './Cities.module.css'
import {City} from '@/types/City'
import useCities from './useCities'
import Button from '../Button'

type Props = {
  cities: City[]
}

function Cities({cities}: Props) {
  const {cityItems, featchWeatherForCity} = useCities({cities})

  return (
    <>
      <span className={styles.header}>Cities</span>

      <section className={styles.body}>
        {cityItems.map(cityItem => (
          <div key={cityItem.city.id} className={styles.cityItem}>
            <span>{cityItem.city.name}</span>
            <Button
              label={`Weather Details`}
              onClick={() => featchWeatherForCity(cityItem.city)}
            />
          </div>
        ))}
      </section>
    </>
  )
}

export default Cities
