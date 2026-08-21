import { NavLink } from 'react-router-dom';
import { useAuth } from './AuthContext';
 
function Menu() {
  const { currentUser } = useAuth();
 
  return (
    <nav className="main-menu" aria-label="Main navigation">
      <NavLink to="/" end>
        Products
      </NavLink>
      {currentUser ? (
        <>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/orders">Orders</NavLink>
        </>
      ) : null}
    </nav>
  );
}
 
export default Menu;