import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";
import Nav from './Components/HashFolder/Homecomponents/Nav.jsx';

import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { Contextout } from './context/contextss.jsx';
import { AddtoOut } from './context/AddtoContext.jsx';
import { REouter } from './context/resu.jsx';
import { OrderOut } from './context/OrderitemContext.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
<Contextout>

<AddtoOut>

<REouter>

<OrderOut>

  <Nav/>
<hr />
      <App />
</OrderOut>


</REouter>


</AddtoOut>



</Contextout>
    </BrowserRouter>
  </StrictMode>
)
