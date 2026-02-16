import { useEffect } from "react"
import {Routes,Route} from 'react-router-dom'
import axios from 'axios'
import { useState } from "react"

import Home from "../components/Home/Home"
import About from "../components/NavLinks/About"
import Cart from "../components/NavLinks/Cart"
import Contact from "../components/NavLinks/Contact"
import Menu from "../components/NavLinks/Menu"
import Order from "../components/NavLinks/Order"
import Services from "../components/NavLinks/Servies"
import CreateProducts from "../components/Products/CreateProducts"
import Products from "../components/Products/Products"
import CreateUser from "../components/User/CreateUser"
import Signing from "../components/User/Signing"

import Grocery from "../components/Productlinks/Grocery"
import Mobiles from "../components/Productlinks/Mobiles"
import Toys from "../components/Productlinks/Toys"
import Laptops from "../components/Productlinks/Laptops"
import Clothes from "../components/Productlinks/Clothes"
import Shoes from "../components/Productlinks/Shoes"
import Cars from "../components/Productlinks/Cars"


//  const Namearr=["Grocery","Mobiles","Toys","Laptops","Clothes","Shoes","Cars"]


const App=()=>{


const NavNames=[
    {
    path:"/",
    elem:Home
  },
    {
    path:"/About",
    elem:About
  },
    {
    path:"/Services",
    elem:Services
  },
    {
    path:"/Contact",
    elem:Contact
  },
    {
    path:"/Order",
    elem:Order
  },
    {
    path:"/Cart",
    elem:Cart
  },
    {
    path:"/Menu",
    elem:Menu
  },
    {
    path:"/CreateProducts",
    elem:CreateProducts
  },
    {
    path:"/Products",
    elem:Products
  },
    {
    path:"/CreateUser",
    elem:CreateUser
  },
    {
    path:"/Signing",
    elem:Signing
  },
    {
    path:"/Grocery",
    elem:Grocery
  },
    {
    path:"/Mobiles",
    elem:Mobiles
  },
    {
    path:"/Toys",
    elem:Toys
  },
    {
    path:"/Laptops",
    elem:Laptops
  },
    {
    path:"/Clothes",
    elem:Clothes
  },
    {
    path:"/Shoes",
    elem:Shoes
  },

    {
    path:"/Cars",
    elem:Cars
  },
]


  return(
    <>
  <Routes>
    <Route path="/" element={<Home/>}/>
{
  NavNames.map((ite,inde)=>(
    <Route path={`/${ite.path}`} element={<ite.elem/>}/>
  ))
}
  </Routes>
    </>
  )
}

export default App