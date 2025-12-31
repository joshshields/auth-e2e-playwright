import { Link } from 'react-router-dom';

function Login() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" data-testid="email" placeholder="Email" />
        <input type="password" data-testid="password" placeholder="Password" />
        <button type="submit" data-testid="login-submit">Login</button>
      </form>
      <div data-testid="login-error"></div>
      <Link to="/forgot-password" data-testid="forgot-link">Forgot Password?</Link>
    </div>
  );
}

export default Login;

