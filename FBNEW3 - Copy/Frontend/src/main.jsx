import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";

import App from './App.jsx'

import {BrowserRouter} from 'react-router-dom'
import { OuterProfileContext } from '../context/ProfileContext.jsx';
import { OuterIsLogged } from '../context/IsIoggedContext.jsx';
import { OuterCart } from '../context/CartAdderContext.jsx';
import { OuterCarts } from '../context/CartsContext.jsx';
import { OuterCartsUser } from '../context/CartsUser.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
<BrowserRouter>
<OuterIsLogged>
<OuterProfileContext>
  <OuterCart>
<OuterCarts>
<OuterCartsUser>

      <App />
</OuterCartsUser>
</OuterCarts>
  </OuterCart>
</OuterProfileContext>
</OuterIsLogged>
</BrowserRouter>

  </StrictMode>
)
