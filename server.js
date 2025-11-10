const express = require('express')
const app = express()
const cors = require('cors')
const PORT = 8000

app.use(cors()) 


const rappers = {
    '21 savage':{
        'age':29,
        'birthname':'Sheyaa Bin Abraham-Joseph',
        'birthLocation':'England',
    },

    'chance the rapper':{
        'age':29,
        'birthname':'Chancelor Bennett',
        'birthLocation':'Chicago, Illinios',
    },

    'dylan':{
        'age':29,
        'birthname':'Dylan',
        'birthLocation':'Dylan',
    },
}


app.get('/', (request, response) =>{
    response.sendFile(__dirname + '/index.html') //2 underscores for dirname 
})

app.get('/api/:rapperName', (request, response)=>{
    const rappersName = request.params.rapperName.toLowerCase() //line edited, stored in variable
    if(rappers[rappersName]){  //bracket notation used instead of dot  
        response.json(rappers[rappersName])

    }else{
        response.json(rappers['dylan'])
    }
            
})

app.listen(process.env.PORT || PORT, ()=>{
    console.log(`The server is running on port ${PORT}! You better go catch it!`)
})