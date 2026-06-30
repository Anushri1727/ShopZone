// src/components/ProductCard/ProductCard.jsx
import { Card, CardMedia, CardContent, Typography,
         Button, Rating, Chip, Box } from '@mui/material'
import { Link } from 'react-router-dom'
import useCart from '../../hooks/useCart'
import { formatPrice } from '../../utils/helpers'

const ProductCard = ({ product }) => {
  const { addItem, isInCart } = useCart()
  const inCart = isInCart(product.id)

  return (
    <Card
      sx={{
        height: '100%',            
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',       
        transition: 'transform 0.2s',
        '&:hover': { transform: 'translateY(-4px)' }
      }}
    >

      {/* Badge — now absolutely positioned, doesn't push layout */}
      {product.badge && (
        <Chip
          label={product.badge.toUpperCase()}
          size="small"
          color={product.badge === 'sale' ? 'error' : 'primary'}
          sx={{
            position: 'absolute',   
            top: 8, left: 8, zIndex: 2,
            fontWeight: 600
          }}
        />
      )}

      {/* Fixed-height image box — same size on EVERY card */}
      <Link to={`/product/${product.id}`}>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            height: 220,            
            width: '100%',
            objectFit: 'cover',    
            backgroundColor: '#f5f5f5', 
            cursor: 'pointer'
          }}
        />
      </Link>

      <CardContent
        sx={{
          flexGrow: 1,                
          display: 'flex',
          flexDirection: 'column',
          gap: 1
        }}
      >
        <Typography
          variant="subtitle1" fontWeight={600}
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.6em'      
          }}
        >
          {product.name}
        </Typography>

        <Box className="flex items-center gap-1">
          <Rating value={product.rating} precision={0.5} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">
            ({product.reviews})
          </Typography>
        </Box>

        <Typography variant="h6" color="primary" fontWeight={700}>
          {formatPrice(product.price)}
        </Typography>

        {/* mt: 'auto' pushes this to the bottom of the flex column */}
        <Box sx={{ mt: 'auto' }}>
          {!product.inStock ? (
            <Button variant="outlined" disabled fullWidth>
              Out of Stock
            </Button>
          ) : (
            <Button
              variant={inCart ? "outlined" : "contained"}
              color={inCart ? "success" : "primary"}
              fullWidth
              onClick={() => !inCart && addItem(product)}
            >
              {inCart ? '✓ Added to Cart' : 'Add to Cart'}
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

export default ProductCard