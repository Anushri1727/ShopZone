// cartContext + useReducer is the best way to manage cart state in a React application. It allows for a centralized state management approach, making it easier to handle complex state logic and actions related to the cart.

// The initial state of the cart is defined as an object with a cartItems array, which will hold the items added to the cart. The cartReducer function takes the current state and an action as arguments and returns a new state based on the action type. In this case, we are handling the 'ADD_ITEM' action, where we check if the item already exists in the cart. If it does, we can update its quantity; if not, we can add it to the cart.

import {createContext, useEffect, useReducer} from 'react'

const initialState = {
    cartItems: [],
}
const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const exist = state.cartItems.find(item => item.id === action.payload.id)
            if(exist) {
            return {
                ...state,
                cartitem: state.cartItems.map(item => item.id === action.payload.id ? {...item, qty: item.qty + 1} : item)
            }
        }
        return {
            ...state,
            cartItems: [...state.cartItems, {...action.payload, qty:1}]
        }
        }

    case 'REMOVE_ITEM': {
        return {
            ...state,
            cartItems : state.cartItems.filter(item => item.id !== action.payload)
        }
    }

    case 'UPDATE_QTY': 
    return {
        ...state,
        cartItem: state.cartItems.map(item => item.id === action.payload.id ? {...item, qty: action.payload.qty}: item)
    }

    case 'CLEAR_CART' : 
    return initialState

    default:
        return state
        
    }
}

// 1. Create the context
export const CartContext = createContext()

// 2. Create the Provider component
export const CartProvider = ({children}) => {

// 3. Initialize from localStorage if cart was saved before
    const saved = localStorage.getItem('shopzone-cart')
     const startState = saved ? { cartItems: JSON.parse(saved) } : initialState

     const [state, dispatch] = useReducer(cartReducer, startState)

// 4. Sync cart to localStorage every time cartItems changes
     useEffect(()=> {
        localStorage.setItem('shopzone-cart', JSON.stringify(state.cartItems))
     }, [state.cartItems])
  // 5. Derive totals — never store these in state
  const itemCount = state.cartItems.reduce(
    (sum, item) => sum + item.qty, 0
  )
  const totalPrice = state.cartItems.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  )

   // 6. Expose everything through context value
  const value = {
    cartItems: state.cartItems,
    dispatch,
    itemCount,
    totalPrice,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

