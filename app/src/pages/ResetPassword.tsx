function ResetPassword() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      <h1>Reset Password</h1>
      <form onSubmit={handleSubmit}>
        <input type="password" data-testid="reset-password" placeholder="New Password" />
        <input type="password" data-testid="reset-confirm" placeholder="Confirm Password" />
        <button type="submit" data-testid="reset-submit">Submit</button>
      </form>
      <div data-testid="reset-error"></div>
    </div>
  );
}

export default ResetPassword;

