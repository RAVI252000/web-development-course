import e from "express";

const app = e();
const port = 3000;

app.get("/",(req,res)=>{
    const day = new Date().getDay();

    let dayType = "a weekday"
    let advice = "it's time to work hard"

    if(day == 0 || day == 6){
        dayType = "a weekend"
        advice = "it's time to have fun"
    }

    res.render("index.ejs",{
        dayType: dayType,
        advice: advice
    })
})

app.listen(port,()=>{
    console.log("Running")
})