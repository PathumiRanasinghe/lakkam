import mongoose from "mongoose"

const BusinessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  priceRange: { type: String, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, default: 0 },
  location: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  phone: { type: String },
  distance: { type: String },
  attraction: { type: String },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  owner: {
    name: { type: String, required: true },
    image: { type: String },
    story: { type: String },
  },
  features: [{ type: String }],
  hours: [
    {
      day: { type: String },
      hours: { type: String },
    },
  ],
})

export const Business = mongoose.models.Business || mongoose.model("Business", BusinessSchema)
