 
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layouts/Layout'
import Homepage from './Pages/Homepage'
import About from './Pages/About'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
import PageNotFound from './Pages/PageNotFound'

export const MyRoutes = () => {
  return (
    <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Homepage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/service" element={<Service />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<PageNotFound />} />
                </Route>
            </Routes>
    </BrowserRouter>
    )
}
