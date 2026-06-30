import React, { Children } from 'react'
import Navbar from './components/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './Pages/Home/Home'
import Coin from './Pages/Coin/Coin'
import CoinContextProvider from './context/CoinContext'

const App = () => {
  const router=createBrowserRouter([
    {path:'/',element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:'coin/:id',element:<Coin/>},
    ]}
  ])
  return (
    <CoinContextProvider>
  <RouterProvider router={router}/>
  </CoinContextProvider>
  
  )
}

export default App