
import NewsDetails from "./Component/NewsDetails";
import { createBrowserRouter } from 'react-router-dom' 
import { RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout'
import Business from './Component/Business'
import Health from './Component/Health'
import Science from './Component/Science'
import Sports from './Component/Sports'
import Technology from './Component/Technology'
import General from './Component/General'

let routers = createBrowserRouter([
  {path:"/",element:<Layout/>,children:[
    {index:true,element:<Business/>},
    {path:"health",element:<Health/>},
    {path:"science",element:<Science/>},
    {path:"sports",element:<Sports/>},
    {path:"technology",element:<Technology/>},
    {path:"general",element:<General/>},
    {
  path: "details", element: <NewsDetails />,
}
    
]}
])

export default function App() {
  return <>
  <RouterProvider router={routers}/>
  </>
}
