function Footer() {
  const year = new Date().getFullYear();
 
  return (
    <footer className="footer">
      <p>Copyright {year} RiChowdary. All rights reserved.</p>
      
    </footer>
  );
}
 
export default Footer;