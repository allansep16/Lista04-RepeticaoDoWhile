let a = 0, b = 1;
let i = 1;
console.log(a);
console.log(b);
do {
    let temp = a + b;
    console.log(temp);
    a = b;
    b = temp;
    i++;
} while (i <= 18);