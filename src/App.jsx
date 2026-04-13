import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import BusinessList from '../components/BusinessList'
import SearchBar from '../components/SearchBar'

function App() {
  return (
    <>
      <SearchBar />
      <BusinessList />
    </>
  )
}

export default App
