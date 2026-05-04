// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser)
// console.log(Object.keys(tinderUser))
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))

// console.log(tinderUser.hasOwnProperty('isLoggedIn'))

const regularUser = {
    email: "some@gmail.com",
    fullName: {
        userFullName: {
            "first name": "Aditya",
            "last name": "Kumar"
        }
    }
}

// console.log(regularUser.fullName.userFullName)

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3 = {obj1, obj2} // it becomes a nested object
// const obj3 = Object.assign({}, obj1, obj2) // obj3 is the copy of 1st argument i.e. object:{}
const obj3 = {...obj1, ...obj2} // most latest and optimal
// console.log(obj3)

const users = [
    {
        id: 1,
        email: "a@gmail.com"
    },
    {
        id: 2,
        email: "b@gmail.com"
    },
    {
        id: 3,
        email: "c@gmail.com"
    }
]

// console.log(users[1].email)

// Object Destructuring
const course = {
    courseName: "javascript in hindi",
    coursePrice: 999,
    courseInstructor: "hitesh"
}

// console.log(course.courseInstructor)
const {courseInstructor: tor} = course
// console.log(courseInstructor)
console.log(tor)