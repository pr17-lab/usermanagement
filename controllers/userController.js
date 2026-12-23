const User = require('../models/userModel')

const createUser = async (req, res) => {
    try {
        const user = await User.create(req.body)
        res.status(201).json({ success: true,  message: "user created successfully", data: user})
    } catch (error) {
        res.status(400).json({success: false,message: error.message})
    }
}

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json({ success: true,message: "users fetched successfully", data: users })
    } catch (error) 
    { 
        res.json({ success: false, message: error.message  })
    }
}

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ success: false, message: "user not found"})
        }
        res.status(200).json({ success: true, message: "user fetched successfully", data: user })
    } catch (error) {
        res.status(400).json({ success: false, message: error.message })
    }
}

const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' })
        if (!user) {
            return res.status(404).json({ success: false,
                message: "user not found"
            })
        }
        res.status(200).json({success: true,
            message: "user updated successfully",
            data: user
        })
    } catch (error) {
        res.status(400).json({ success: false, message: error.message  })
    }
}

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }
        res.status(200).json({ success: true,  message: "user deleted successfully",  data: user})
    } catch (error) {
        res.status(400).json({ success: false, message: error.message })
    }
}

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser }
