import mongoose from "mongoose";

export const connectDB = async () => {
	await mongoose.connect('mongodb+srv://gs89304014_db_user:9050405573@cluster0.pxm98ze.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}