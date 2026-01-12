import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './components/store/store.js'
import { BrowserRouter, createBrowserRouter, Router, RouterProvider } from 'react-router-dom'
import MainPage from './components/pages/MainPage.jsx'
import SearchLayout from './components/pages/SearchLayout.jsx'
import Header from './components/Layout/Header.jsx'
import DetailPage from './components/pages/DetailPage.jsx'


const router = createBrowserRouter([
    {
        element: <App />,
        path: '/',
        children: [
            {
                element: <MainPage />,
                path: '/',
                children: [
                    {
                        element: <SearchLayout />,
                        path: '/',
                    }
                ]
            },
            {
                element: <DetailPage />,
                path: '/places/:id'
            }
        ]
    }
])
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Provider store={store}>
            <RouterProvider router={router} />
        </Provider>
    </StrictMode>
);
