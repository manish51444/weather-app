import React, { useRef, useState, useEffect } from 'react'
import './Weather.css'
import search_icon from './search.png'
import clear_icon from './clear.png'
import cloud_icon from './cloud.png'
import rain_icon from './rain.png'
import wind_icon from './wind.png'
import drizzle_icon from './drizzle.png'
import snow_icon from './snow.png'
import humidity_icon from './humidity.png'

const Weather = () => {

  const inputRef = useRef(null)
  const [weatherData, setWeatherData] = useState(null)
    
  const allIcons = {
         "01d": clear_icon,
         "01n": clear_icon,
         "02d": cloud_icon,
         "02n": cloud_icon,
         "03d": cloud_icon,
         "03n": cloud_icon,
         "04d": drizzle_icon,
         "04n": drizzle_icon,
         "09d": rain_icon,
         "09n": rain_icon,
         "10d": rain_icon,
         "10n": rain_icon,
         "13d": snow_icon,
         "13n": snow_icon,
        }

    const search = async (city) => {
      if (!city) return

      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
        const response = await fetch(url)
        const data = await response.json()
        console.log(data)
        const icon = allIcons[data.weather[0].icon] || clear_icon
        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location: data.name,
          icon
        })
      } catch (error) {
        console.error(error)
      }
    }

   useEffect(() => {
      search("London")
     }, [])

  if (!weatherData) {
    return (
      <div className='Weather'>
        <div className='search-bar'>
          <input ref={inputRef} type="text" placeholder='search' />
          <img src={search_icon} alt="search" onClick={() => search(inputRef.current.value)} />
        </div>
        <p>Loading weather...</p>
      </div>
    )
  }

  return (
    <div className='Weather'>
     <div className='search-bar'>
        <input ref={inputRef} type="text" placeholder='search'/>
        <img src={search_icon} alt="search" onClick={() => search(inputRef.current.value)} />
      </div>
      <img src={weatherData.icon} alt="weather icon" className='weather_img'/>
      <p className='temp'>{weatherData.temperature}°c</p>
      <p className='place'>{weatherData.location}</p>
      <div className='weather_data'>
        <div className='col'>
          <img src={humidity_icon} alt="humidity" />
          <div>
            <p>{weatherData.humidity} %</p>
            <span>humidity</span>
          </div>
        </div>
        <div className='col'>
          <img src={wind_icon} alt="wind" />
          <div>
            <p>{weatherData.windSpeed} km/h</p>
            <span>wind speed</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weather
