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

export const getPost = (postId) => {
  const result = fetch(`${getServerUrl()}/posts/${postId}`, {
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    noCORS: true,
  });
  return result;
};

export const deletePost = async (postId) => {
  const result = await fetch(`${getServerUrl()}/posts/${postId}`, {
    method: 'DELETE',
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
  });
  return result;
};

export const writeComment = async (pageId, comment) => {
  const result = await fetch(`${getServerUrl()}/posts/${pageId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    body: JSON.stringify({ commentContent: comment }),
  });
  return result;
};

export const getComments = async (postId) => {
  const result = await fetch(`${getServerUrl()}/posts/${postId}/comments`, {
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    noCORS: true,
  });
  return result;
};

export const deleteComment = (postId, commentId) => {
  const result = fetch(`${getServerUrl()}/posts/${postId}/comments/${commentId}`, {
    method: 'DELETE',
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
  });
  return result;
};

export const updateComment = (postId, commentId, commentContent) => {
  const result = fetch(`${getServerUrl()}/posts/${postId}/comments/${commentId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    body: JSON.stringify(commentContent),
  });
  return result;
};

export const createPost = (boardData) => {
  const result = fetch(`${getServerUrl()}/posts`, {
    method: 'POST',
    body: JSON.stringify(boardData),
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
  });
  return result;
};

export const updatePost = (postId, boardData) => {
  const result = fetch(`${getServerUrl()}/posts/${postId}`, {
    method: 'PATCH',
    body: JSON.stringify(boardData),
    headers: {
      'Content-Type': 'application/json',
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
  });

  return result;
};

export const fileUpload = (formData) => {
  const result = fetch(getServerUrl() + '/posts/upload/attach-file', {
    method: 'POST',
    body: formData,
  });

  return result;
};

export const getBoardItem = (postId) => {
  const result = fetch(getServerUrl() + `/posts/${postId}`, {
    method: 'GET',
    headers: {
      session: getCookie('session'),
      userId: getCookie('userId'),
    },
    noCORS: true,
  });

  return result;
};
