import './App.css'
import {Provider} from "react-redux"
import store from "./store/store"
import {router} from "./routes"
import { RouterProvider } from 'react-router-dom'

function App() {


  return (
    <Provider store={store}>
      <RouterProvider router={router}>
        <h1> Mega project {import.meta.env.VITE_TEST} </h1>
      </RouterProvider>    
    </Provider>
  )
}

export default App
