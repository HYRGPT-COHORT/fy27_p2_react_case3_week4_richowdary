import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import Menu from './Menu';
 
function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <Menu />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;