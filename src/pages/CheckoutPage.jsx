// src/pages/CheckoutPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Container, Grid, Typography, TextField,
  Button, Box, Divider, CircularProgress
} from '@mui/material'
import useCart from '../hooks/useCart'
import { formatPrice } from '../utils/helpers'

const fakeOrderSubmit = () =>
  new Promise(resolve => setTimeout(resolve, 2000))

const SuccessScreen = ({ name, total }) => (
  <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
    <CheckCircleOutlineOutlined sx={{ fontSize: 72, color: 'success.main', mb: 2 }} />
    <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>Order Placed! 🎉</Typography>
    <Typography color="text.secondary" sx={{ mb: 1 }}>Thank you, {name}!</Typography>
    <Typography color="text.secondary" sx={{ mb: 4 }}>
      Your order of {formatPrice(total)} will be delivered soon.
    </Typography>
    <Button variant="contained" size="large" component={Link} to="/">
      Continue Shopping
    </Button>
  </Container>
)

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', pincode: '', city: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [finalTotal, setFinalTotal] = useState(0)

  if (cartItems.length === 0 && !orderPlaced) {
    navigate('/')
    return null
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = (form) => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Full name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.phone.trim())   errs.phone   = 'Phone is required'
    else if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Enter 10-digit number'
    if (!form.address.trim()) errs.address = 'Address is required'
    if (!form.pincode.trim()) errs.pincode = 'Pincode is required'
    else if (!/^\d{6}$/.test(form.pincode)) errs.pincode = 'Enter 6-digit pincode'
    if (!form.city.trim())    errs.city    = 'City is required'
    return errs
  }

  const handleSubmit = async () => {
    const errs = validate(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    setFinalTotal(totalPrice)
    await fakeOrderSubmit()
    clearCart()
    setLoading(false)
    setOrderPlaced(true)
  }

  if (orderPlaced) return <SuccessScreen name={form.name} total={finalTotal} />

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 4 }}>Checkout</Typography>

      <Grid container spacing={4}>
        {/* Left — delivery form */}
        <Grid item xs={12} md={7}>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>Delivery Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Full Name" name="name" value={form.name}
                onChange={handleChange} error={!!errors.name} helperText={errors.name} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" name="email" value={form.email}
                onChange={handleChange} error={!!errors.email} helperText={errors.email} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone Number" name="phone" value={form.phone}
                onChange={handleChange} error={!!errors.phone} helperText={errors.phone} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Delivery Address" name="address" value={form.address}
                onChange={handleChange} error={!!errors.address} helperText={errors.address}
                multiline rows={3} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="City" name="city" value={form.city}
                onChange={handleChange} error={!!errors.city} helperText={errors.city} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Pincode" name="pincode" value={form.pincode}
                onChange={handleChange} error={!!errors.pincode} helperText={errors.pincode} />
            </Grid>
          </Grid>
        </Grid>

        {/* Right — order summary */}
        <Grid item xs={12} md={5}>
          <Box sx={{ bgcolor: '#f9f9f9', p: 3, borderRadius: 2, position: 'sticky', top: 80 }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Order Summary</Typography>
            {cartItems.map(item => (
              <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">{item.name} × {item.qty}</Typography>
                <Typography variant="body2">{formatPrice(item.price * item.qty)}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography fontWeight={700}>Total</Typography>
              <Typography fontWeight={700} color="primary">{formatPrice(totalPrice)}</Typography>
            </Box>
            <Button variant="contained" size="large" fullWidth onClick={handleSubmit} disabled={loading}>
              {loading
                ? <><CircularProgress size={18} sx={{ mr: 1, color: 'white' }} /> Placing Order...</>
                : 'Place Order'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}

export default CheckoutPage