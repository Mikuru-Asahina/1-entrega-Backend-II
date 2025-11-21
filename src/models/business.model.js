import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
    {
        name: { 
            type: String, 
            required: [true, "Business name is required"],
            trim: true,
            unique: true
        },
        products: [{ 
            type: mongoose.Schema.Types.ObjectId, 
            ref: "Product" 
        }],
    },
    { 
        timestamps: true 
    }
)

export const BusinessModel = mongoose.model("Business", businessSchema)
