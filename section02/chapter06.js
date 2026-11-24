let arr = [1,2,3];

for (let i = 0; i < arr.length; i++) {
    // console.log(arr[i]);
}

let arr2 = [4,5,6,7,8];

for (let i = 0; i < arr2.length; i++) {
    // console.log(arr2[i]);
}


for (let item of arr) {
    // console.log(item);
}


let person = {
    name: "이정환",
    age: 27,
    hobby: "tennis"
};

let keys = Object.keys(person);
// console.log(keys);

for (let i = 0; i < keys.length; i++) {
     // console.log(keys[i]);
}

for (let key of keys) {
    const value = person[key];
    // console.log(key, value);
}

let values = Object.values(person);
// console.log(values);

for (let value of values) {
    // console.log(value);
}

for (let key in person) {
    const value = person[key];
    console.log(key, value);
}
