// src/hooks/useCart.js
import { useContext } from 'react'
import toast from 'react-hot-toast'  
import { CartContext } from '../context/CartContext'

const useCart = () => {
  const { cartItems, dispatch, itemCount, totalPrice } =
    useContext(CartContext)

  const addItem = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
     toast.success(`${product.name} added to cart!`, {
      icon: '🛒'
    })
  }

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
        toast('Item removed from cart', { icon: '🗑️' })

  }

  const updateQty = (productId, qty) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id: productId, qty } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId)
  }

  return {
    cartItems,
    itemCount,
    totalPrice,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    isInCart,
  }
}

export default useCart