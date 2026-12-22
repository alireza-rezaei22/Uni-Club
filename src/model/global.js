import mongoose from "mongoose";

const schema = new mongoose.Schema({
    isSnowFallActive:{ 
        type: Boolean,
        default: false,
    }
})
const globalModel = mongoose.models.global || mongoose.model('global', schema)
export default globalModel