function add10 (num) {
    const promise = new Promise((resolve, reject) => {
        // 비동기 작업 실행함수
        // executor

        setTimeout(() => {
            // const num = 10;

            if (typeof num === "number") {
                resolve(num + 10);
            } else {
                reject("num이 숫자가 아닙니다.");
            }

            // resolve("안녕");
            // reject("왜 실패했는 지 이유...");
        }, 2000);
    });

    return promise;
}

add10(0)
    .then((result) => {
    console.log(result);
})
    .then((result) => {
    console.log(result);
})
    .then((result) => {
    console.log(result);
})
    .catch((error) => {
    console.log(error);
})



// setTimeout(() => {
//     console.log(promise);
// }, 3000);

// promise.then((value) => {
//     console.log(value)
// }).catch((error) => {
//     console.log(error);
// });

// promise.catch((error) => {
//     console.log(error);
// });