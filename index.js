// tight coupling

// class TwilioMessaging {
//     send(message) {
//         console.log("Message sending success to the user\t this message", message)
//     }
// }

// class UserManagement {
//     constructor() {
//         this.registerMessage = new TwilioMessaging()
//     }
//     register(username) {
//         console.log("IN database -> user added to the database", username)
//         this.registerMessage.send("welcome User") //change
//     }
// }

// const userManagement = new UserManagement()

// userManagement.register("Sanju Vijayakumar")



// Loosely couplling

//event emitters
//emit ----> even trigger
//on ------> event listener

// const EventEmitter = require("events")    //events module

// const newEmitter = new EventEmitter()     //instance

// let username = "sanju1234"
// let password = "sanju111"

// newEmitter.on("user_added", (data) => {
//     console.log(data.username, data.password)
// })

// newEmitter.emit("user_added", {username, password})




// const EventEmitter = require("events")    //events module

// const newEmitter = new EventEmitter()

// newEmitter.on("user_added", (data) => {
//     console.log("Send registration mail to the user \t", data.username)
// })
// newEmitter.on("user_added", (data) => {
//     console.log("Send registration SMS to the user \t", data.username)
// })
// newEmitter.on("user_added", (data) => {
//     console.log("Send registration password to the user \t", data.password)
// })

// newEmitter.emit("user_added", {
//     username: "Sanju",
//     password: "Sanj111"
// })


const http = require("http")
const fs = require("fs")
const EventEmitter = require("events")
const path = require("path")

const buttonEmitter = new EventEmitter()

buttonEmitter.on("button_clicked", ()=> {
    console.log(`Current date is ${new Date().toLocaleDateString()}`)
})

buttonEmitter.on("button_clicked", () => {
    console.log(`New user logged in`)
    fs.writeFile("output.txt", "New user data  user name  : akhil , username: sanju", (err) => {
        if (err) {
            console.log("error writing the data", err)
        }
        console.log("user saved to the database")
    })
})

buttonEmitter.on("button_clicked", () => {
    console.log(`New user logged in`)
})

buttonEmitter.on("button_clicked", () => {
    console.log(`New user logged in`)
})


const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/") {
        fs.readFile(path.join(__dirname, "index.html"), (err, content) => {
            if (err) {
                res.writeHead(404)
                res.end("No html file found")

                return
            }

            res.writeHead(200, { "content-type": "text/html" })
            res.end(content)
        })
    } else if (req.url === "/trigger" && req.method === "POST") {
        buttonEmitter.emit("button_clicked")

        res.writeHead(200, { "content-type": "text/html" })
        res.end(`
            <h1>Successfully completed the <span>Event Emitter - Check the terminal for the result</span> </h1> 
            `)
    }
})

server.listen(3000, ()=> {
    console.log("Server listening on port", 3000)
})