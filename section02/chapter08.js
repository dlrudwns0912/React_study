let arr1 = [1,2,3];

arr1.forEach(function(item, idx, arr) {
    // console.log(item, idx);
});

let doubledArr = [];

arr1.forEach((item) => {
    doubledArr.push(item * 2);
});

// console.log(doubledArr);

let arr2 = [1,2,3];

// let isInclude = arr2.includes(3)
let isInclude = arr2.includes(10)
// console.log(isInclude);


let arr3 = [1,2,3,3,3,3];
let index = arr3.indexOf(2);
// let index = arr3.indexOf(20);
// console.log(index);


let arr4 = [1,2,3];
const findedIndex = arr4.findIndex((item) => item % 2 !== 0);
// console.log(findedIndex);


let arr5 = [
    { name: "이정환" },
    { name: "홍길동" }
];

const finded = arr5.find(
    (item) => item.name = "이정환"
);

console.log(finded);