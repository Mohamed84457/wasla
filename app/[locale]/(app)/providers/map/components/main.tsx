"use client";
import { Coordinates } from "@/app/components/Ui/maps/VistorLeafletLocationMap";
import LocationMap from "@/app/components/Ui/maps/VistorLocationMap";
import providerService from "@/app/services/provider.service";
import { VistorProviderResponse } from "@/app/types/provider";
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";

export default function MapProviders() {
  const [providers, setProviders] = useState<VistorProviderResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const DEFAULT_CENTER: Coordinates = {
    lat: 30.78847,
    lng: 31.00192,
  };
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // get providers
  useEffect(() => {
    let isMounted = true;
    const getProviders = async () => {
      setLoading(true);
      setError(null);
      setProviders(null);
      try {
        const { data } = await providerService.getAllProviders({});
        console.log(data);
        if (isMounted) {
          setProviders(data);
        }
      } catch (err) {
        setError("Faild to fetched providers");
        showToast({
          title: "Providers page",
          description: "Faild to fetched providers",
          type: "error",
        });
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    getProviders();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const getLocation = async () => {
      setLocationLoading(true);
      setLocationError(null);
      setUserLocation(null);
      try {
        const location = await getUserLocation();
        if (isMounted) {
          setUserLocation({
            lat: location.latitude,
            lng: location.longitude,
          });
        }
      } catch (error: any) {
        if (isMounted) {
          showToast({
            title: "providers map page",
            description: error,
            type: "error",
          });
        }
      } finally {
        if (isMounted) {
          setLocationLoading(false);
        }
      }
    };
    getLocation();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading || !providers || locationLoading) {
    return (
      <div className="h-full w-full p-2">
        <Skeleton className="w-full h-full" />
      </div>
    );
  }

  return (
    <div>
      <LocationMap
        center={userLocation || DEFAULT_CENTER}
        value={userLocation}
        professionals={providers}
        onProviderClick={(p) => console.log(p)}
      />
    </div>
  );
}
