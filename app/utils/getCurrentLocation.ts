export interface UserLocation {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export const getUserLocation = (): Promise<UserLocation> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser."));
      return;
    }

    if (!window.isSecureContext) {
      reject(new Error("Location requires HTTPS or localhost."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: position.timestamp,
        });
      },
      (error) => {
        switch (error.code) {
          case 1:
            reject(
              new Error(
                "Location access is blocked. Enable Location permission in your browser's site settings, then try again.",
              ),
            );
            break;

          case 2:
            reject(new Error("Your current location is unavailable."));
            break;

          case 3:
            reject(new Error("Location request timed out. Please try again."));
            break;

          default:
            reject(new Error("Unable to get your location."));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  });
};
