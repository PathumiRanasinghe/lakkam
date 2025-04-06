import mongoose from "mongoose";

interface IDestination {
  name: string;
  location: string;
  description: string;
  image: string;
  businessCount: number;
  rating: number;
}

const DestinationSchema = new mongoose.Schema<IDestination>(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "/placeholder.svg" },
    businessCount: { type: Number, required: true },
    rating: { type: Number, required: true },
  },
  { collection: "destinations" }
);

const Destination =
  mongoose.models.Destination || mongoose.model<IDestination>("Destination", DestinationSchema);

export default Destination;
