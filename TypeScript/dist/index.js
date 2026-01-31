import express from "express";
import env from "dotenv";
import userRoute from "./routes/user.route.js";
import mongoose from "mongoose";
env.config();
const PORT = process.env.PORT || 3000;
mongoose
    .connect(process.env.LIVE_DB)
    .then(() => console.log("Mongoose connected successfully!"))
    .catch((error) => console.error(error));
const app = express();
app.use(express.json());
app.use(userRoute);
app.listen(PORT, () => {
    console.log("App is running");
});
//# sourceMappingURL=index.js.map