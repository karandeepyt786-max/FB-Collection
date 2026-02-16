const express=require("express")
const cors=require("cors")
const path=require("path")

const app=express()


app.use(cors())

app.use("/logo",express.static(path.join(__dirname,"./public/Logo")))
app.use("/SendMainOrderImg",express.static(path.join(__dirname,"./public/images/HomeNavImages/images/iconpics")))

app.use("/Home",require("./Routes/SendNames.js").Routes)

app.listen(5000)