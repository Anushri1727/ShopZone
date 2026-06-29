import { Storefront } from '@mui/icons-material'
import {AppBar, Badge, IconButton, Toolbar,Typography} from '@mui/material'
import {Link} from 'react-router-dom'
import { Storefront as StorefrontIcon, ShoppingCart as ShoppingCartIcon } from '@mui/icons-material';
import useCart from '../../hooks/useCart'

const Navbar = () => {
    const {itemCount} = useCart();// Replace with actual cart count from state or context
    return (
        <AppBar position='sticky' sx={{bgcolor:'#1a1a2e'}}>
            <Toolbar sx={{display:'flex', justifyContent:'space-between'}}>
                <Link to='/' className='flex items-center gap-2 no-underline text-white'>
                    <StorefrontIcon sx={{color: '#e94560' }}/>
                    <Typography variant='h6' sx={{color: '#fff', fontWeight: 'bold'}}>
                        ShopZone
                    </Typography>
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