import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', href, onClick, type = 'button' }) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition duration-300 inline-block text-center';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-orange-600',
    secondary: 'bg-secondary text-white hover:bg-red-700',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-primary',
  };

  const className = `${baseStyles} ${variants[variant]}`;

  if (href) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
};

export default Button;