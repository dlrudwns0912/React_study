// function returnFalse() {
//     console.log("False")
//     // return false;
//     return undefined;
// }
//
// function returnTrue() {
//     console.log("True")
//     // return true;
//     return 10;
// }

// console.log(returnFalse() && returnTrue());
// console.log(returnTrue() && returnFalse());
// console.log(returnTrue() || returnFalse());
// console.log(returnFalse() || returnTrue())


function printName(person) {
    const name = person && person.name;
    console.log(name || "person의 값이 없음");
}

printName();
printName({ name: "이정환" })