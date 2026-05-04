// singleton
// Object.create 

// object literals
const mySym = Symbol("Key1")

const JsUser = {
    "name": "Aditya",
    "full name": "Aditya Kumar",
    [mySym]: "Lock1",
    age: 20,
    location: "Ranchi",
    email: "adityashroud07@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Friday"]
}

// console.log(JsUser.name)
// console.log(JsUser["name"])
// console.log(JsUser["full name"])
// console.log(JsUser.lastLoginDays);
// console.log(JsUser[mySym]);

// JsUser.location = "Lohardaga"
// Object.freeze(JsUser)
// JsUser.location = "Kuru"
// console.log(JsUser["location"])

JsUser.greeting = function(){
    console.log("Hello, JS User")
}

JsUser.greetingTwo = function(){
    console.log(`Hello! \nJS User, ${this["full name"]}, your email is ${this.email}`)
}

JsUser.greeting()
JsUser.greetingTwo()