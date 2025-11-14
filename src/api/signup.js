import { getCookie, getServerUrl } from '../utils/api.js';

export const userSignup = async (data) => {
  const result = await fetch(`${getServerUrl()}/users/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  return result;
};

export const checkEmail = async (email) => {
  const result = await fetch(`${getServerUrl()}/users/email/check?email=${email}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return result;
};

export const checkNickname = async (nickname) => {
  const result = await fetch(`${getServerUrl()}/users/nickname/check?nickname=${nickname}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return result;
};

export const fileUpload = async (file) => {
  const result = await fetch(`${getServerUrl()}/users/upload/profile-image`, {
    method: 'POST',
    body: file,
  });
  return result;
};

export const userModify = async (userId, changeData) => {
  const result = await fetch(`${getServerUrl()}/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: userId,
    },
    body: JSON.stringify(changeData),
  });
  return result;
};

export const userDelete = async (userId) => {
  const result = await fetch(`${getServerUrl()}/users/${userId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: userId,
    },
  });
  return result;
};
export const changePassword = async (userId, password) => {
  const result = fetch(`${getServerUrl()}/users/${userId}/password`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: userId,
    },
    body: JSON.stringify({
      password,
    }),
  });
  return result;
};
