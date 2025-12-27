const Logo = ({ size = 40 }: { size?: number }) => (
  <img
    src="/logo.png"
    alt="Sai Super Pack Logo"
    style={{
      maxWidth: '100%',
      maxHeight: size,
      width: 'auto',
      height: 'auto',
      objectFit: 'contain',
      display: 'block'
    }}
  />
);

export default Logo;
