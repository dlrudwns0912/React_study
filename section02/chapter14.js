async function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                name: "이정환",
                id: "winterlood"
            });
        }, 1500);
    });
}

// console.log(getData());


async function printData() {
    const data = await getData();
    console.log(data)
}

printData();