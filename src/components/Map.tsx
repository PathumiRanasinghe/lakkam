"use client";

import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

type Business = {
  _id: number;
  name: string;
  category: string;
  priceRange: string;
  rating: number;
  location: string;
  description: string;
  images: string[];
  distance: string;
  attraction: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};

type MapComponentProps = {
  businesses: Business[];
};

export default function MapComponent({ businesses }: MapComponentProps) {
  useEffect(() => {
    const loadMap = async () => {
      const L = await import("leaflet");

      const container = document.getElementById("map") as (HTMLElement & { _leaflet_id?: number }) | null;
      if (container?._leaflet_id) {
        container._leaflet_id = undefined;
      }

      const map = L.map("map").setView(
        businesses.length
          ? [businesses[0].coordinates.lat, businesses[0].coordinates.lng]
          : [8.3114, 80.4037],
        9
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const customIcon = L.icon({
        iconUrl: "/pin.png",
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      businesses.forEach((b) => {
        L.marker([b.coordinates.lat, b.coordinates.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(`<b>${b.name}</b><br>${b.category}`);
      });

      return () => {
        map.remove();
      };
    };

    loadMap();
  }, [businesses]);

  return <div id="map" style={{ height: "100%", width: "100%" }}></div>;
}
