import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'

const Home = lazy(()=> import("./pages/Home"))
const Dashboard = lazy(()=> import("./pages/Dashboard"))
const Settings = lazy(()=> import("./pages/Settings"))

const router = createBrowserRouter([
    {
        path:"/",
        element:(
            <Suspense fallback={<p>Loading Page ...</p>}>
                <App />
            </Suspense>
        ),
        children:[
            {index:true,element:<Home />},
            {path:"dashboard",element:<Dashboard />},
            {path:"settings", element:<Settings />}
        ],
    }
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)