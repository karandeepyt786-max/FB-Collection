import { Routes,Route } from "react-router-dom"
import Home from "../Components/Home/Home"
import CreateAccount from "../Components/signinout/CreateAccount"
import Signing from "../Components/signinout/Signing"

const App=()=>{
    return(
  
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/Create" element={<CreateAccount/>}/>
<Route path="/Signin" element={<Signing/>}/>

</Routes>

    )
}

export default App