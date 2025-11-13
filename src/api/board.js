import { getCookie, getServerUrl } from '../utils/api';

export const getPosts = (offset, limit) => {
  const result = fetch(`${getServerUrl()}/posts?offset=${offset}&limit=${limit}`, {
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    noCORS: true,
  });
  return result;
};
