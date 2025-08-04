// https://edabit.com/challenge/3CaszbdZYGN4otQD8
const triArea = (num1, num2) => {
    let res = num1 * num2 / 2;
    if (res < 1) {
        console.log("invalid variables");
    } else {
        console.log(res);
    }
}
triArea(3, 2);