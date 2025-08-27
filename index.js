const express = require('express');

const app = express()

app.use(express.json());

app.get("/api/users", (req,res)=>{
    res.json({
        name: "Rufina",
        surname: "Garaeva",
        age: 19,
        gender: "female"

    }

    )
})
app.post("/api/users", (req,res)=>{
    const {name, surname, age, gender} = req

    res.status(200).json({
        message: "Пользователь успешно создан!",
        user: {
            name,
            surname,
            age,
            gender
        }
    })
})
app.listen(10000,()=>{
    console.log("Сервер запущен на http://localhost:10000")
})

