const Product = require('../models/product')

const create = async (req, res) => {
    try {

        const newProduct = {
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            quantity: req.body.quantity,
        }
        const createdProduct = await Product.create(newProduct)

        res.status(201).json(createdProduct)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const index = async (req, res) => {
    try {

        const allProducts = await Product.find().sort({ createdAt: -1 })

        res.status(200).json(allProducts)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const show = async (req, res) => {
    try {

        const foundProduct = await Product.findById(req.params.id)

        if (!foundProduct) {
            return res.status(404).json({ message: "Product not found" })
        }

        return res.status(200).json(foundProduct)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const update = async (req, res) => {
    try {

        const newValues = {
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            quantity: req.body.quantity,
        }

        // if (req.body.title) {
        //     newValues.title = req.body.title
        // }
        // if (req.body.description) {
        //     newValues.description = req.body.description
        // }
        // if (req.body.category) {
        //     newValues.category = req.body.category
        // }
        // if (req.body.price) {
        //     newValues.price = req.body.price
        // }
        // if (req.body.quantity) {
        //     newValues.quantity = req.body.quantity
        // }

        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, newValues, { new: true, runValidators: true })

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" })
        }

        return res.status(200).json(updatedProduct)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {

        const deletedProduct = await Product.findByIdAndDelete(req.params.id)

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" })
        }

        return res.status(200).json(deletedProduct)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}


module.exports = {
    create,
    index,
    show,
    update,
    deleteProduct,
}