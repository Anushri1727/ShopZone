// src/components/CartItem/CartItem.jsx
import { Box, Typography, IconButton } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import useCart from '../../hooks/useCart'
import { formatPrice } from '../../utils/helpers'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'

const CartItem = ({ item }) => {
  const { updateQty, removeItem } = useCart()

  const handleDecrease = () => {
    if (item.qty === 1) {
      removeItem(item.id)  // 👈 if qty hits 0, just remove it entirely
    } else {
      updateQty(item.id, item.qty - 1)
    }
  }

  return (
    <Box sx={{
      display: 'flex', gap: 2, py: 2,
      borderBottom: '1px solid #eee', alignItems: 'center'
    }}>
      <Box component="img" src={item.image} alt={item.name}
        sx={{ width: 80, height: 80, borderRadius: 1, objectFit: 'cover', bgcolor: '#f5f5f5' }} />

      <Box sx={{ flex: 1 }}>
        <Typography fontWeight={600}>{item.name}</Typography>
        <Typography color="text.secondary" variant="body2">
          {formatPrice(item.price)} each
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 1 }}>
        <IconButton size="small" onClick={handleDecrease}>
          <RemoveIcon fontSize="small" />
        </IconButton>
        <Typography sx={{ px: 1.5 }}>{item.qty}</Typography>
        <IconButton size="small" onClick={() => updateQty(item.id, item.qty + 1)}>
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>

      <Typography fontWeight={700} sx={{ minWidth: 90, textAlign: 'right' }}>
        {formatPrice(item.price * item.qty)}
      </Typography>

      <IconButton onClick={() => removeItem(item.id)} color="error">
        <RemoveCircleIcon />
      </IconButton>
    </Box>
  )
}
export default CartItem