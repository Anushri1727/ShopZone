import { Storefront } from '@mui/icons-material'
import {AppBar, Badge, IconButton, Toolbar,Typography, Box} from '@mui/material'
import {Link} from 'react-router-dom'
import { Storefront as StorefrontIcon, ShoppingCart as ShoppingCartIcon } from '@mui/icons-material';
import useCart from '../../hooks/useCart'

const Navbar = () => {
    const {itemCount} = useCart();
    return (
        <AppBar position='sticky' sx={{bgcolor:'#1a1a2e'}}>
            <Toolbar sx={{display:'flex', justifyContent:'space-between'}}>
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
  {/* Trophy SZ icon */}
  <svg width="44" height="52" viewBox="0 0 44 52">
    <rect x="6" y="8" width="32" height="26" rx="5" fill="#e94560"/>
    <path d="M6,14 Q0,14 0,22 Q0,30 6,30" fill="none" stroke="#e94560" strokeWidth="5" strokeLinecap="round"/>
    <path d="M38,14 Q44,14 44,22 Q44,30 38,30" fill="none" stroke="#e94560" strokeWidth="5" strokeLinecap="round"/>
    <text x="22" y="28" fontFamily="sans-serif" fontSize="16" fontWeight="500" fill="white" textAnchor="middle">SZ</text>
    <rect x="16" y="34" width="12" height="7" fill="#e94560"/>
    <rect x="8" y="41" width="28" height="5" rx="2.5" fill="#e94560"/>
    <polygon points="36,4 28,18 34,18 26,34 40,12 34,12" fill="white" opacity="0.9"/>
  </svg>
  {/* Wordmark */}
  <Box>
    <Typography sx={{ color: '#e94560', fontSize: 10, fontWeight: 500, letterSpacing: '3px', lineHeight: 1 }}>SPORTS</Typography>
    <Typography sx={{ color: 'white', fontSize: 22, fontWeight: 500, letterSpacing: '-0.5px', lineHeight: 1.2 }}>ShopZone</Typography>
    <Typography sx={{ color: '#e94560', fontSize: 8, letterSpacing: '2px', opacity: 0.8 }}>SHOP. PLAY. WIN.</Typography>
  </Box>
</Link>
                <Link to='/cart' >
                <IconButton>
                    <Badge badgeContent={itemCount} color="error">
                        <ShoppingCartIcon sx={{color: '#fff'}}/>
                    </Badge>
                </IconButton>
                </Link>
            </Toolbar>
        </AppBar>
    )
}
export default Navbar