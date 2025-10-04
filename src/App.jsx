import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const countries = [
    { name: "India", value: "IN", cities: ["Delhi", "Mumbai"] },
    { name: "Pak", value: "PK", cities: ["Lahore", "Karachi"] },
    { name: "Bangladesh", value: "BG", cities: ["Dhaka", "Chittagong"] }
  ];
  const [selectedCountry, setSelectedCountry] = useState(0)

  // console.log(data)

  return (
    <>
      <select onChange={(e) => setSelectedCountry(e.target.value)}>
        {
          countries.map((element, index) => (
            <option value={index} key={index}>{element.name}</option>
          ))
        }
      </select>
      <select >
        {
          countries[selectedCountry].cities.map((item, index) => (
            <option key={index} value="item">{item}</option>
          ))
        }


      </select>
    </>
  )
}

export default App
