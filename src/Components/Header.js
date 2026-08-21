import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
 
function Header() {
  const { currentUser, cartCount, logout } = useAuth();
  const navigate = useNavigate();
 
  const handleLogout = () => {
    logout();
    navigate('/');
  };
 
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark" aria-hidden="true">
          R
        </span>
        <span>
          <strong>RiChowdary ShopCenter</strong>
          <small>Online Shopping</small>
        </span>
      </Link>
 
      <nav className="account-nav" aria-label="Account navigation">
        {currentUser ? (
          <>
            <span className="welcome">Hi, {currentUser.userName}</span>
            <Link className="nav-button" to="/cart">
              Cart <span className="cart-count">{cartCount}</span>
            </Link>
            <button className="nav-button" type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="nav-button" to="/login">
              Login
            </Link>
            <Link className="nav-button accent" to="/register">
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
 
export default Header;