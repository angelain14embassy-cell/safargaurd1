
'use client';

import { useState, useEffect } from "react";

// In a real app, this would be a more robust UUID.
const generateId = () => `user_${new Date().getTime()}_${Math.random().toString(36).substring(2, 9)}`;

export function useUserId() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    let storedUserId = localStorage.getItem("safargaurd_userId");
    if (!storedUserId) {
      storedUserId = generateId();
      localStorage.setItem("safargaurd_userId", storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  return userId;
}

export type GeolocationState = {
  loading: boolean;
  latitude: number | null;
  longitude: number | null;
  error: GeolocationPositionError | null;
};

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    loading: true,
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
        setState(s => ({...s, loading: false, error: new GeolocationPositionError()}));
        return;
    }

    const onSuccess = (position: GeolocationPosition) => {
      setState({
        loading: false,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null,
      });
    };

    const onError = (error: GeolocationPositionError) => {
      setState({
        loading: false,
        latitude: null,
        longitude: null,
        error,
      });
    };

    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  }, []);

  return state;
}
