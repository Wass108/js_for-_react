const Logo = ({ compact = false, className = '' }) => (
  <span className={`logo ${className}`}>
    <img src={compact ? '/logo-ev-tunisia-400.png' : '/logo-ev-tunisia.png'} alt="EV Tunisia" />
  </span>
);
export default Logo;
