// src/pages/ProductDetailPage.jsx
import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Container, Grid, Typography, Button, Rating,
         Chip, Box, IconButton, Breadcrumbs } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { products } from '../data/products'
import useCart from '../hooks/useCart'
import { formatPrice } from '../utils/helpers'

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem, isInCart } = useCart()
  const [qty, setQty] = useState(1)

  // 👈 Number(id) — converting string param to number for comparison
  const product = products.find(p => p.id === Number(id))

  // Guard clause — product not found
  if (!product) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">Product not found</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Products
        </Button>
      </Container>
    )
  }

  const inCart = isInCart(product.id)

  const handleAddToCart = () => {
    // addItem only adds qty 1 at a time (from your reducer)
    // so we call it `qty` times to respect the selected quantity
    for (let i = 0; i < qty; i++) addItem(product)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>

      <Breadcrumbs sx={{ mb: 3 }}>
        <Link to="/" style={{ color: 'inherit' }}>Products</Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={5}>

        {/* Left — image */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            sx={{ width: '100%', borderRadius: 2, bgcolor: '#f5f5f5' }}
          />
        </Grid>

        {/* Right — details */}
        <Grid item xs={12} md={6}>
          {product.badge && (
            <Chip
              label={product.badge.toUpperCase()}
              color={product.badge === 'sale' ? 'error' : 'primary'}
              size="small" sx={{ mb: 2 }}
            />
          )}

          <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Rating value={product.rating} precision={0.5} readOnly />
            <Typography color="text.secondary">
              ({product.reviews} reviews)
            </Typography>
          </Box>

          <Typography variant="h4" color="primary" fontWeight={700} sx={{ mb: 3 }}>
            {formatPrice(product.price)}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
            {product.description}
          </Typography>

          {!product.inStock ? (
            <Chip label="Out of Stock" color="default" sx={{ mb: 2 }} />
          ) : (
            <>
              {/* Quantity selector */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Typography>Quantity:</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 1 }}>
                  <IconButton size="small" onClick={() => setQty(q => Math.max(1, q - 1))}>
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ px: 2 }}>{qty}</Typography>
                  <IconButton size="small" onClick={() => setQty(q => q + 1)}>
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Button
                variant="contained" size="large" fullWidth
                onClick={handleAddToCart}
                sx={{ mb: 1.5 }}
              >
                Add {qty} to Cart
              </Button>

              {inCart && (
                <Button variant="outlined" fullWidth onClick={() => navigate('/cart')}>
                  Go to Cart
                </Button>
              )}
            </>
          )}
        </Grid>
      </Grid>
    </Container>
  )
}
export default ProductDetailPage