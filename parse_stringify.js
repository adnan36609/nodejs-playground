const object={
    name: "aman",
    age: 22,
    college: "IIIT Bhopal"
}

//`backticks` for multi-line string, "s/d-quotes" for single-line string  
const string=`{
    "name": "aman",
    "age": 22,
    "college": "IIIT Bhopal"
}` 

// const string='{ "name": "aman", "age": 22, "college": "IIIT Bhopal" }'

//json object to string:
let new_string=JSON.stringify(object)
console.log(new_string)
console.log(typeof new_string)

//json string to object:
let new_object=JSON.parse(string)
console.log(new_object)
console.log(typeof new_object)