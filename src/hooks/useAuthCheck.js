"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const useAuthCheck = () => {
  const router = useRouter();

  const decodeJwt = (token) => {
    try {
      // Split the token into parts (header, payload, signature)
      const base64Payload = token.split('.')[1];
      // Decode the payload
      const decodedPayload = JSON.parse(atob(base64Payload));
      return decodedPayload;
    } catch (error) {
      console.error('Error decoding JWT', error);
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    const decodedToken = decodeJwt(token);

    if (!decodedToken) {
      localStorage.removeItem('token');
      router.push('/login');
      return;
    }

    const currentTime = Date.now() / 1000;

    if (decodedToken.exp < currentTime) {
      localStorage.removeItem('token');
      router.push('/login');
    }
  }, [router]);
};

export default useAuthCheck;
