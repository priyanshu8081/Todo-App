import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    prize: {
        type: String,
        required: true
    },
    stock: {
        type: String,
        required: true
    },
})

export const productModel = mongoose.model('products', productSchema);