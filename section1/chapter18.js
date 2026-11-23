let obj1 = new Object();
let obj2 = {};

let person = {
    name: '이경준',
    age: 17,
    hobby: 'asdf',
    extra: true
}

let name = person.name;
console.log(name);

let age = person["age"];
console.log(age);

let property = "hobby";
let hobby = person[property];
console.log(hobby);

person.job = "fe developer";
person["favorite"] = "떡볶이;"
console.log(person);

person.job = "educator";
person['favorite'] = "초콜릿"
console.log(person);

delete person.job;
delete person["favorite"];
console.log(person);

let result1 = "name" in person;
let result2 = "cat" in person;
console.log(result1);
console.log(result2);