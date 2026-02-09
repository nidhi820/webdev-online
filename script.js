// console.log("Hello, Nidhi!");

// let a = 23
// const b = 45
// var c = 67
// console.log(a + b + c);

// let name = "Nidhi"
// console.log("My name is " + name);

// function greetUser(userName) {
//     return "Hello, " + userName + "!";
// }
// alert("Welcome to the site!");
// alert("hello taklu");


// console.log(greetUser("Nidhi"));
// console.log(greetUser("Manan"));
// console.log(greetUser("Krishna"));
// console.log(greetUser("Motigend"));
// console.log("This is a simple JavaScript file.");
// console.log("It demonstrates basic syntax and operations.");
// console.log("Have a great day!");
// console.log("Goodbye!");
// console.log("This is a simple JavaScript file.");

// console.log("It demonstrates basic syntax and operations.");
// console.log("Have a great day!");
// console.log("Goodbye!");
// alert("This is the end of the script.");


// let str = "hello"
// console.log(str.toUpperCase());
// console.log(str.length);

// let toString = "8775654"
// console.log(toString);

// let string = "hello welcome to javascript"

// console.log(str)
// console.log(str.length)

// //let name="aashit"
// //let age=18
// //let salary=97768768

// let aashitdata = {
//     name: "aashit",
//     age: 18,
//     salary: 97768768
// }
// console.log(aashitdata)
// console.log(aashitdata.name)
// console.log(aashitdata.age)
// console.log(aashitdata.salary)

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// console.log(arr)
// console.log(arr.length)
// console.log(arr[0])
// console.log(arr[4])
// console.log(arr[8])

// let hello = ["aashit", "manan", "krishna"]
// console.log(hello)
// console.log(hello.length)
// console.log(hello[0])
// console.log(hello[2])
// console.log(hello[3])



// function add() {
//     let sum = 7 + 6;
//     console.log(sum)
// }

// add();

// function multiply(x, y) {
//     let mul = x * y;
//     console.log(mul)
// }
// multiply(7, 6);

// let num = "3434";
// // num+=10
// console.log(num);
// // num-=5
// console.log(num);
// console.log(num * 2);
// console.log(num / 3);
// console.log(num % 4);
// console.log(num == 3434)
// console.log(num !== 3434)
// console.log(num === 3434)

// console.log(45 > 34)
// console.log(34 < 23)

// console.log(true && true)
// console.log(true || false)

// console.log(!false)
// console.log(!true)
// keyword = "javascript"
// console.log(keyword === "javascript" ? "Correct Keyword" : "Incorrect Keyword");

// let aashit = 10
// let manan = 20
// if (aashit > 0) {
//     console.log("aashit is greater")
// } else if (aashit === manan) {
//     console.log("both are equal")
// }
// else {
//     console.log("manan is greater")
// }


// let grade = b
// switch (grade) {
//     case 'A':
//         console.log("Excellent")
//         break;
//     case 'B':
//         console.log("Very Good")
//         break;
//     case 'C':
//         console.log("Good")
//         break;
//     case 'D':
//         console.log("Needs Improvement")
//         break;
//     default:
//         console.log("Invalid Grade")
// }

// let i;
// for (i = 1; i <= 10; i = i + 1) {  //starting point; condition;update
//     console.log(2 * i)
// }

// console.log(i)

// let uno = "hello welcome to the java script"
// let l = 0
// while (uno[l]) {
//     if (uno[l] === "v")
//         console.log("v is present")
//     l++
// }

// const print = () => console.log("sample")
// print()
// print()


// function dear() {
//     var d = 8869
//     let sample = "aashit"
//     const c = 9999

//     console.log(d)
//     console.log(sample)
//     console.log(c)
// }
// dear();

// function outerFunction() {
//     let count = 0
//     return function () {
//         console.log("Outer Function Count:", count);
//         count++
//     }
// }

// const fn = outerFunction()
// fn()
// fn()
// fn()


// let schoolbag = { "books": 5, "pens": 10, "notebooks": 7 }
// console.log(schoolbag)
// console.log(schoolbag.books)
// console.log(schoolbag.pens)
// console.log(schoolbag.notebooks)


// let y = [1, 2, 3, 4, 5, hello = "aashit"]
// //y[2]=welcome
// //console.log(y.length)


// console.log(y)
// ///y.push("abc")
// //y.pop()
// //y.shift()
// //y.unshift("xyz")


// //console.log(y.slice(1,4))

// y.splice(2, 1, "welcome")
// console.log(y)

// let numpy = [1, 2, 3, 4, 5, 6,]
// console.log(arr)
// //const newarr=arr.map((ele)=>{
// //  return ele*2
// //})
// //console.log(newarr)

// //const filteredData= arr.filter(ele=> ele>4);
// //console.log(filteredData)

// const sum = arr.reduce((acc, curr) => {
//     return acc + curr
// }, 0)
// console.log(sum)


// const para = document.querySelectorAll("p") //returns node list
// para[0].textContent = "hello aashit"
// para[1].textContent = "welcome to javascript"
// para[2].textContent = "this is dom manipulation"
// para[3].textContent = "have a great day"
// console.log(para)

// const container = document.querySelector("#container")
// container.style.backgroundColor = ("lightblue")

// container.style.padding = "10px"
// container.style.borderRadius = "5px"
// container.style.textAlign = "center"
// console.log(container)

// function show() {
//     alert("hello mr amrik")
// }
// button.addEventListener("click", show)
// button.removeEventListener("click", show)

// //btn.addEventListener('keydown', function(event)=>{
// //  console.log("Key down event:", event.key);
// //});


// btn.addEventListener('keyup', function (event) {
//     console.log("Key up event:", event.key);
// });

// //stop.addEventListener('click', function(){
// //  btn.removeEventListener('click', show);
// //})

// let count = 0; // Initial value

// // Set interval to run every 1000ms (1 second)
// let intervalId = setInterval(() => {
//     count++; // Increment the number
//     console.log(count); // Print current value

//     // Stop the interval when it reaches 10
//     if (count === 10) {
//         clearInterval(intervalId);
//         console.log("Stopped at 10");
//     }
// }, 1000);


//const studentNAMES=document.querySelector('#names')
//const studentAGES=document.querySelector('.btn')
//const addStudentButton=document.querySelector('.list')

//button.addEventListener('click', ()=>{
//const li =document.createElement('li')
//const deleteBtn=document.createElement('button')
//deleteBtn.innerText='Delete'
// deleteBtn.addEventListener('click',()=>{
//list.removeChild(li)
//})
// li.innerText=studentNAMES.value
//list.appendChild(li)
//  studentNAMES.value=''
//})
// console.log("Starting homework...");
// setTimeout(() => {
//     console.log ("Homework done!");
// console.log("Starting dinner...");
// setTimeout(() => {
//     console.log("Dinner done!");
// console.log("Getting ready to go out...");
// setTimeout(() => {
//     console.log ("Going to the playground!");
// }, 1000); // after dinner
//   }, 1500); // dinner time
// } , 2000); // homework time

// function finishHomework(callback) {
//     console.log("Starting homework...");
//     setTimeout(() => {
//         console.log("Homework done!");
//         callback();
//     }, 8000);
// }
// function eatDinner(callback) {
//     console.log("Starting dinner...");
//     setTimeout(() => {
//         console.log("Dinner done!");
//         callback();
//     }, 8000);
// }
// function goToPlayground() {
//     console.log("Going to the playground!");
// }
// finishHomework(() => {
//     eatDinner(() => {
//         goToPlayground();
//     });
// });

// const homeworkPromise = new Promise((resolve, reject) => {
// console.log(" I promise to do my homework by tomorrow.");
//     setTimeout(() => {
//         const didHomework = true;
//         if (didHomework) {
//             resolve("I finished my homework and submitted it!");
//         } else {
//             reject(" I forgot to do my homework.");
//         }
//     }, 8000);
// });
// console.log(" Waiting for the homework to finish...");
// console.log(homeworkPromise); // Promise is in 'pending' state

// function doHomework() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let homeworkDone = true;
//             if (homeworkDone) {
//                 console.log("Homework is done");
//                 resolve("Homework complete");
//             } else {
//             }
//             reject("Homework not done");
//         }, 8000);
//     });
// }
// function eatDinner() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let dinnerEaten = true;
//             if (dinnerEaten) {
//                 console.log(" Dinner is eaten");
//                 resolve("Dinner complete");
//             } else { }
//             reject(" Didn't eat dinner");
//         }, 9000);
//     });
// }
// function goToPlayground() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let permission = true;
//             if (permission) {
//                 console.log(" Went to the playground");
//                 resolve("Playground time!");
//             } else {
//                 reject(" Not allowed to go out");
//             }
//         }, 10000);
//     });
// }
// // Promise Chaining Starts
// doHomework()
//     .then((data) =>{
//         console.log(data);
//         return eatDinner();
//     })
//     .then((data) => {
//         console.log(data);
//         return goToPlayground();
//     })
//     .catch((erroг) => {
//         console.log("Something went wrong:", erroг);
//     })
//     .finally(() => {
//         console.log("Day ended Go to sleep");
//     });

function orderFood() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Food ordered successfully!");
            resolve();
        }, 1000);
    });
}

function deliverFood() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Food delivered successfully!");
            resolve();
        }, 1000);
    });
}

function eatFood() {
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            console.log("Eating food...");
            resolve()
        }, 1000);
    });
}
// Using async/await to handle the Promises and
async function foodorder() {
    await orderFood();
    await deliverFood();
    await eatFood();
    console.log("Enjoy your meal!");
}
foodorder()