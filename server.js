// import express from "express"
// import cors from "cors"
// // import { config } from "dotenv"
// import { connectDB } from "./config/db.js"
// import foodRouter from "./routes/foodRoute.js"
// import userRouter from "./routes/userRoute.js"
// import 'dotenv/config.js'
// import cartRouter from "./routes/cartRoute.js"
// import orderRouter from "./routes/orderRoute.js"
// // import { varifyOrder } from "./controllers/orderController.js"





// // app config
// const app = express()
// const port = process.env.PORT || 4000



// // middleware
// app.use(express.json())
// app.use(cors())

// // db connction
// connectDB();


// //api endpoint
// app.use("/api/food",foodRouter)
// app.use("/images",express.static('uploads'))
// app.use("/api/user",userRouter)
// app.use("/api/cart",cartRouter)
// app.use("/api/order",orderRouter)
// // app.use("/api/verify",varifyOrder)



// app.get("/",(req,res)=>{
//     res.send("API Working")
// })

// app.listen(port,()=>{
// 	console.log(`Server Started on http://localhost:${port}`)
// })




import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config.js'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"

// app config
const app = express()
const port = process.env.PORT || 4000   // ✅ FIXED

// middleware
app.use(express.json())
app.use(cors({
  origin: "*",
  credentials: true
}))

// db connection
connectDB()

// api endpoints
app.use("/api/food", foodRouter)
app.use("/images", express.static("uploads"))
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter)
app.use("/api/order", orderRouter)

app.get("/", (req, res) => {
  res.send("API Working")
})

app.listen(port, () => {
  console.log(`Server Started on port ${port}`)
})
