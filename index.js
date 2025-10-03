const express = require("express")
const fs = require("fs")

let productData = {
            name : "product 1",
            price : 100,
            description : "description 1"
}

const app = express()

app.use(express.json()) 


// fetch

app.get('/',(req,res)=>{
    fs.readFile("./db.json" ,"utf-8" ,(err,data)=>{
        if(err)
        {
            res.send("Error!",err)
        }
        else
        {   
            const {product} = JSON.parse(data)
            res.send(product)        
        }
    })
})


// addproduct

app.post('/addproduct',(req,res)=>{
    fs.readFile("./db.json","utf-8",(err,data)=>{
        if(err){
            res.end("something went Wrong!!")
        }
        else{
             const dataFromdb = JSON.parse(data)
                let productID = dataFromdb.product[dataFromdb.product.length - 1].id;

                const newSingleProductData = {...productData, id: + productID}
                dataFromdb.product.push(newSingleProductData)
                console.log(newSingleProductData)
                
        }
    })
})

// delete

app.delete('/deleteproduct/:id',(req,res)=>{

    const {id} = req.params
    fs.readFile('./db.json',"utf-8",(err,data)=>{
        if(err)
        {
            res.send(err)
        }
        else
        {
            const dataFromdb = JSON.parse(data)
            const filterProduct = dataFromdb.product.filter((el)=>el.id!=id)
            fs.writeFile('./db.json',JSON.stringify({product:filterProduct}))
        }
    })
    res.send("Data Deleted")
})
app.listen(8080,()=>{
    console.log("Server Running on Port 8080")
    console.log("http://localhost:8080")
})