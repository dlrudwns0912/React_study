let date1 = new Date();
// console.log(date1);

let date2 = new Date("1997-01-07 10:10:10");
// console.log(date2);


let ts1 = date1.getTime();
// console.log(ts1);

let date4 = new Date(ts1);
// console.log(date1, date4);


let year = date1.getFullYear();
let month = date1.getMonth() + 1;
let date = date1.getDate();

let hour = date1.getHours();
let minute = date1.getMinutes();
let seconds = date1.getSeconds();


// date1.setFullYear(2023);
// date1.setMonth(2);
// date1.setDate(30);
//
// date1.setHours(23);
// date1.setMinutes(59);
// date1.setSeconds(59);



console.log(date1.toDateString());
console.log(date1.toLocaleString());