const express = require("express")
const app = express()　
const {createProxyMiddleware} = require("http-proxy-middleware") 
const rateLimit = require("express-rate-limit")

require("dotenv").config()
const url = require("url")

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10000, 
})

app.use(limiter)

app.get("/", (req, res) => { 
    res.send("This is my proxy server")
})　

app.use("/corona-tracker-world-data", (req, res, next) => {
    createProxyMiddleware({
        target: "https://monotein-books.vercel.app/api/corona-tracker/summary",
        changeOrigin: true,
        pathRewrite: {
            [`^/corona-tracker-world-data`]: "",
        },
    })(req, res, next)
})



app.listen(5000,() =>{
	console.log("on local host 5000")
})