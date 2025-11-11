import { getServerUrl } from '../utils/api';

export const userLogin = async (email, password) => {
  const result = await fetch(`${getServerUrl()}/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  });
  return result;
};
