import { AnimatePresence } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import Services from '../pages/Services.jsx'
import Gallery from '../pages/Gallery.jsx'
import Contact from '../pages/Contact.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Shop from '../pages/Shop.jsx'
import ProductDetails from '../pages/ProductDetails.jsx'
import Cart from '../pages/Cart.jsx'
import Checkout from '../pages/Checkout.jsx'
import AccessDenied from '../pages/AccessDenied.jsx'
import ProtectedRoute from '../features/auth/ProtectedRoute.jsx'
import AdminProtectedRoute from '../features/auth/AdminProtectedRoute.jsx'
import OrderList from '../features/orders/OrderList.jsx'

import AdminLayout from '../pages/admin/AdminLayout.jsx'
import AdminLogin from '../pages/admin/AdminLogin.jsx'
import AdminDashboard from '../pages/admin/AdminDashboard.jsx'
import AdminProducts from '../pages/admin/AdminProducts.jsx'
import AdminProductDetails from '../pages/admin/AdminProductDetails.jsx'
import AdminAddProduct from '../pages/admin/AdminAddProduct.jsx'
import AdminDeleteProduct from '../pages/admin/AdminDeleteProduct.jsx'

export default function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/access-denied" element={<AccessDenied />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

        <Route element={<AdminProtectedRoute requireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/products/:id" element={<AdminProductDetails />} />
            <Route path="/admin/add/product" element={<AdminAddProduct />} />
            <Route path="/admin/productsdetails" element={<Navigate to="/admin/products" replace />} />
            <Route path="/admin/delete-product" element={<AdminDeleteProduct />} />
          </Route>
        </Route>

        <Route path="/Admin/login" element={<Navigate to="/admin/login" replace />} />
        <Route path="/addmin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/addmin/login" element={<Navigate to="/admin/login" replace />} />
        <Route path="/addmin/dashboard" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/addmin/products" element={<Navigate to="/admin/products" replace />} />
        <Route path="/addmin/productsdetails" element={<Navigate to="/admin/products" replace />} />
        <Route path="/addmin/add/product" element={<Navigate to="/admin/add/product" replace />} />
        <Route path="/addmin/delete-product" element={<Navigate to="/admin/delete-product" replace />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<OrderList />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
