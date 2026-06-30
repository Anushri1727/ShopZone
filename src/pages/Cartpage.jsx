// src/pages/CartPage.jsx
import { Container, Typography, Box, Button, Divider } from '@mui/material'
import { useNavigate, Link } from 'react-router-dom'
import CartItem from '../components/CartItem/CartItem'
import useCart from '../hooks/useCart'
import { formatPrice } from '../utils/helpers'

const CartPage = () => {
  const { cartItems, totalPrice, itemCount } = useCart()
  const navigate = useNavigate()

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <Container sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Your cart is empty</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Looks like you haven't added anything yet
        </Typography>
        <Button variant="contained" component={Link} to="/">
          Start Shopping
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 4 }}>
        Shopping Cart ({itemCount} items)
      </Typography>

      {/* List of cart items */}
      <Box sx={{ mb: 4 }}>
        {cartItems.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </Box>

      {/* Order summary */}
      <Box sx={{ bgcolor: '#f9f9f9', p: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography color="text.secondary">Subtotal</Typography>
          <Typography>{formatPrice(totalPrice)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography color="text.secondary">Shipping</Typography>
          <Typography color="success.main">Free</Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" fontWeight={700}>Total</Typography>
          <Typography variant="h6" fontWeight={700} color="primary">
            {formatPrice(totalPrice)}
          </Typography>
        </Box>
        <Button
          variant="contained" size="large" fullWidth
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </Button>
      </Box>
    </Container>
  )
}
export default CartPage