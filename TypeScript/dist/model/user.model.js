import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
    },
});
const model = mongoose.model("Users", userSchema);
export default model;
//# sourceMappingURL=user.model.js.map