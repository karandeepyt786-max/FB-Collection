import {Link,Routes,Route} from 'react-router-dom'

import Home from './Components/HashFolder/Home/Home'
import About from './Components/HashFolder/Home/About'
import Services from './Components/HashFolder/Home/Services'
import CreateAccount from './Components/HashFolder/SignIn/CreateAccount'
import Signin from './Components/HashFolder/SignIn/Signin'

import Grocery from './Components/HashFolder/Maincomponents/CenterItems/Grocery'
import Mobile from './Components/HashFolder/Maincomponents/CenterItems/Mobile'
import Toys from './Components/HashFolder/Maincomponents/CenterItems/Toys'
import Laptops from './Components/HashFolder/Maincomponents/CenterItems/Laptops'
import Clothes from './Components/HashFolder/Maincomponents/CenterItems/Clothes'
import Shoes from './Components/HashFolder/Maincomponents/CenterItems/Shoes'
import Cars from './Components/HashFolder/Maincomponents/CenterItems/Cars'
import Cart from './Components/HashFolder/Home/Cart'
import Order from './Components/HashFolder/Home/Order'

const App=()=>{
  const itearr=[
    {
    path:"/Grocery",
    elem:Grocery
  },
    {
    path:"/Mobile",
    elem:Mobile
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
   <Routes>
    <Route path='/' element={ <Home/>}/>
    <Route path='/About' element={ <About/>}/>
    <Route path='/Services' element={ <Services/>}/>
    <Route path='/createAccount' element={ <CreateAccount/>}/>
    <Route path='/Signin' element={ <Signin/>}/>
    <Route path='/Cart' element={ <Cart/>}/>
    <Route path='/Orders' element={<Order/>}/>

    {itearr.map((items,index)=>(
      <Route key={index} path={items.path} element={<items.elem/>}/>
    ))}
   </Routes>

  )
}

export default App