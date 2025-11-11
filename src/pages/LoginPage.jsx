import Button from '../components/Button';
import Input from '../components/Input';
import { useState } from 'react';

function LoginPage() {
  const [email, setEmail] = useState('');
  return (
    <>
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button>Login</Button>
    </>
  );
}

export default LoginPage;
