let arr1 = [1,2,3];
let arr2 = [4,...arr1,5,6];
console.log(arr2);

let obj1 = {
    a: 1,
    b: 2
};

let obj2 = {
    ...obj1,
    c: 3,
    d: 4
};

console.log(obj2)

function funA(p1, p2, p3) {
    console.log(p1, p2, p3);
}

funA(...arr1);


function funB(one, two, ...rest) {
    console.log(rest);
}

funB(...arr1);