// function callback() {
//   console.log("calling a callback function, done!");
// }

// const app = (a, b, callback) => {
//   console.log("sum is : ", a + b);
//   callback();
// };

// app(3, 4, callback);


const sum=(a, b, callback)=>{
    console.log(a+b)
    callback()
    // return a+b
}

const result=sum(3, 4, ()=>{
    console.log("i am a callback function");
})

console.log(result)