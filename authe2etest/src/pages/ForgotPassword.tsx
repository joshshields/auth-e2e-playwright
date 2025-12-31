import { Link } from 'react-router-dom';

function ForgotPassword() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      <h1>Forgot Password</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" data-testid="forgot-email" placeholder="Email" />
        <button type="submit" data-testid="forgot-submit">Submit</button>
      </form>
      <div data-testid="forgot-success"></div>
      <Link to="/login" data-testid="back-to-login">Back to Login</Link>
    </div>
  );
}

export default ForgotPassword;

