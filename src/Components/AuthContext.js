import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  addCartItem,
  getCartSummary,
  getUserCartItems,
  loginUser,
  removeCartItem,
  updateCartItem,
} from '../services/api';
import { getCartCount, groupCartItems } from '../Utils/data';
 
const USER_STORAGE_KEY = 'richowdary-shopcenter-user';//key
const AuthContext = createContext(null);


function readStoredUser() {
  try {
    const storedValue = localStorage.getItem(USER_STORAGE_KEY);
    const user = JSON.parse(storedValue);
    if (user) {
      return user;
    }
    if (storedValue) {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
  }
  return null;
}
 
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(readStoredUser);
  const [cartSummary, setCartSummary] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const groupedCartItems = groupCartItems(cartItems);
 
  const refreshCart = useCallback(async () => {
    if (!currentUser) {
      setCartSummary(null);
      return null;
    }
    const [summary, items] = await Promise.all([
      getCartSummary(currentUser.userId), //api call
      getUserCartItems(currentUser.userId),
    ]);
    setCartSummary(summary);
    setCartItems(Array.isArray(items) ? items : []);
    return summary;
  }, [currentUser]); //when currentuser changes react creates an updated version of refershcart
 
  useEffect(() => {
    if (currentUser) {
      refreshCart().catch(() => setCartSummary(null));
    }
  }, [currentUser]);
 
  const login = async (credentials) => {
    const user = await loginUser(credentials);
    if (!user) {
      throw new Error(
        'The login service returned an invalid response. Please try again or contact support.'
      );
    }

    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    setCurrentUser(user);
    return user;
  };
 
  const logout = () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    setCurrentUser(null);
    setCartSummary(null);
    setCartItems([]);
  };
 
  const setProductQuantity = async (productId, quantity) => { //changes quantity of product in the cart
    if (!currentUser) {
      throw new Error('Please log in to update your cart.');
    }
 
    const matchingItems = cartItems.filter((item) => item.productId === productId);
 
    if (quantity < 1) { //remove cart item
      await Promise.all(matchingItems.map((item) => removeCartItem(item.cartId)));
    } else if (matchingItems.length === 0) {
      await addCartItem({
        userId: currentUser.userId,
        productId:productId,
        cartQuantity: quantity,
      });
    } else {
      const [firstItem, ...duplicateItems] = matchingItems;
      await updateCartItem(firstItem.cartId, quantity);
      await Promise.all(duplicateItems.map((item) => removeCartItem(item.cartId)));
    }
 
    await refreshCart();
  };
 
  return (
    <AuthContext.Provider
      value={{
        currentUser,
        cartSummary,
        cartItems,
        groupedCartItems,
        cartCount: groupedCartItems.length
          ? groupedCartItems.reduce(
              (total, item) => total + Number(item.productQuantity ?? item.quantity ?? 1),
              0
            )
          : getCartCount(cartSummary),
        login,
        logout,
        refreshCart,
        setProductQuantity,
      }}
    >
      {children} //any component under this can access all these values
    </AuthContext.Provider>
  );
}
 
export function useAuth() {
  return useContext(AuthContext);
}