import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: [true, "Order number is required"],
            unique: true, // número único por orden
            trim: true
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User is required"]
        },

        business: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Business",
            required: [true, "Business is required"]
        },

        products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: [1, "Quantity must be at least 1"]
            },
            price: {
                type: Number,
                required: true,
                min: [0, "Price must be equal or greater than 0"]
            },
            subtotal: {
                type: Number,
                required: true,
                min: [0, "Subtotal must be equal or greater than 0"]
            }
        }
        ],

        totalPrice: {
            type: Number,
            required: true,
            min: [0, "Total price must be equal or greater than 0"]
        },

        status: {
            type: String,
            enum: ["pending", "paid", "delivered", "cancelled"],
            default: "pending"
        }
    },
    {
        timestamps: true,
    }
)

export const OrderModel = mongoose.model("Order", orderSchema)
