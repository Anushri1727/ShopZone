// src/pages/ProductsPage.jsx
import { useState, useMemo } from 'react'
import { Container, Grid, Typography, Chip, Box,
         TextField, InputAdornment, MenuItem } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ProductCard from '../components/ProductCard/ProductCard'
import { products, categories } from '../data/products'

const ProductsPage = () => {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const filteredProducts = useMemo(() => {
    let result = [...products]
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory)
    }
    if (search.trim()) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    }
    if (sortBy === 'price-asc')  result.sort((a,b) => a.price - b.price)
    if (sortBy === 'price-desc') result.sort((a,b) => b.price - a.price)
    if (sortBy === 'rating')     result.sort((a,b) => b.rating - a.rating)
    return result
  }, [search, activeCategory, sortBy])

  return (
    <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, md: 4 } }}>

      <Typography variant="h4" fontWeight={700} sx={{ mb: 4 }}>
        All Products
      </Typography>

      {/* Search bar */}
      <TextField
        fullWidth
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          }
        }}
      />

      {/* Category filter chips */}
      <Box sx={{ display: 'flex', gap: 1.2, mb: 3, flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <Chip
            key={cat} label={cat}
            onClick={() => setActiveCategory(cat)}
            color={activeCategory === cat ? "primary" : "default"}
            variant={activeCategory === cat ? "filled" : "outlined"}
            sx={{ px: 0.5 }}
          />
        ))}
      </Box>

      {/* Results count + sort */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography color="text.secondary">
          {filteredProducts.length} products
        </Typography>
        <TextField
          select size="small" value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="default">Sort by</MenuItem>
          <MenuItem value="price-asc">Price: Low to High</MenuItem>
          <MenuItem value="price-desc">Price: High to Low</MenuItem>
          <MenuItem value="rating">Top Rated</MenuItem>
        </TextField>
      </Box>

      {/* Empty state */}
      {filteredProducts.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h6" color="text.secondary">
            No products found for "{search}"
          </Typography>
        </Box>
      ) : (
        // Product grid
        <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
          {filteredProducts.map(product => (
            <Grid xs={12} sm={6} md={4} lg={3} key={product.id} sx={{ display: 'flex' }}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}

    </Container>
  )
}
export default ProductsPage