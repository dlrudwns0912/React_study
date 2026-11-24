let arr1 = [1,2,3];

// arr1.push(4, 5, 6);
// console.log(arr1);

const new_length = arr1.push(4,5,6)
// console.log(new_length);


let arr2 = [1,2,3];
arr2.pop();

const poppedItem = arr2.pop();
// console.log(arr2);
// console.log(poppedItem);

let arr3 = [1,2,3];
const shiftedItem = arr3.shift();
// console.log(shiftedItem);

let arr4 = [1,2,3];
// console.log(arr4);
const unshiftItem = arr4.unshift(0);
// console.log(unshiftItem);


let arr5 = [1,2,3,4,5];
let sliced = arr5.slice(2, 5);
// console.log(sliced);
// console.log(arr5);


let arr6 = [1,2];
let arr7 = [3,4];

let concatedArr = arr6.concat(arr7);
// console.log(concatedArr);
