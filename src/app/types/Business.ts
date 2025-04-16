export type Business = {
    _id: number;
    name: string;
    category: string;
    priceRange: string;
    rating: number;
    reviewCount: number;
    location: string;
    description: string;
    images: string[];
    distance: string;
    attraction: string;
    phone?: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    owner: {
      name: string;
      image?: string;
      story?: string;
    };
    features: string[];
    hours: {
      day: string;
      hours: string;
    }[];    
  };
  