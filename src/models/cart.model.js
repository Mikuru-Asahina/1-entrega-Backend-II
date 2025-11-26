import mongoose from "mongoose"

const cartSchema = new mongoose.Schema(
    {
        products: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: [true, "El ID del producto es obligatorio"],
                    index: true   // mejora búsquedas por producto
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: [1, "La cantidad mínima es 1"],
                    default: 1
                }
            }
        ]
    },
    {
        timestamps: true,
    }
)

export const CartModel = mongoose.model("Cart", cartSchema)

