const Routes=require("express").Router()
const Controller=require("../Controller/SendNames")

Routes.get("/Names",Controller.SendNames)
Routes.get("/Logo",Controller.SendNavLogo)
Routes.get("/SendMainOrderImg",Controller.SendMainOrderImg)


exports.Routes=Routes