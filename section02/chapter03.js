let arr = [1,2,3];

// let one = arr[0];
// let two = arr[1];
// let three = arr[2];

let [one, two, three, four, five = 5] = arr;
console.log(one, two, three, four, five);

let person = {
    name: "이정환",
    age: 27,
    hobby: "tennis"
};

let { name, age, hobby, extra} = person;
console.log(name, age, hobby, extra)


const func = ({name, age , hobby, extra}) => {
    console.log({name, age, hobby, extra})
}

func(person);
