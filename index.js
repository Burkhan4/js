let n = 10;

let k = 4;

for (let i = 1; i <= n; i++) {
    console.log("for_1:  " + k);
}

// done


let a = 4;

let b = 8;

let n1 

for (let i = a; i <=b; i++) {
    console.log("for_2:  " + i);
    n++;
}
console.log("n (sonlar soni): " + n1);

// done


let a1 = 4;
let b1 = 10;

let n2 = 0;

for (let i = b1 - 1; i > a1; i--) {
    console.log("for_3: " + i);
    n2++;
}

console.log("n (sonlar soni): " + n2);

// done


let price = 12.5;

for (let i = 1; i <= 10; i++) {
    console.log("for_4: " + (price * i));
}

// done


let price1 = 12.5;

for (let i = 0.1; i <= 1; i += 0.1) {
    console.log("for_5: " + (price1 * i).toFixed(1));
}

// done


let price2 = 12.5;   // 1 kg konfet narxi

for (let i = 1.2; i <= 2; i += 0.2) {
    console.log("for_6: " + (price2 * i).toFixed(1));
}

// done


let a2 = 3;
let b2 = 8;

let sum = 0;

for (let i = a2; i <= b2; i++) {
    sum += i;
}

console.log("for_7 (yig'indi): " + sum);

// done


let a3 = 2;
let b3 = 6;

let product = 1;

for (let i = a3; i <= b3; i++) {
    product *= i;
}

console.log("for_8 (ko'paytma): " + product);

// done


let a4 = 2;
let b4 = 6;

let sumSquares = 0;

for (let i = a4; i <= b4; i++) {
    sumSquares += i * i;
}

console.log("for_9 (kvadratlar yig'indisi): " + sumSquares);

// done


let n21 = 5;

let sum1 = 0;

for (let i = 1; i <= n21; i++) {
    sum1 += 1 / i;
}

console.log("for_10 (yig'indi): " + sum1.toFixed(2));

// done


let n3 = 5;

let sum2 = 0;

for (let i = n3; i <= 2 * n3; i++) {
    sum2 += i * i;
}

console.log("for_11 (yig'indi): " + sum2);

// done


let n4 = 5;

let product1 = 1;

for (let i = 0; i < n4; i++) {
    product1 *= 1.1 + 0.1 * i;
}

console.log("for_12 (ko'paytma): " + product1.toFixed(2));

// done


let n5 = 5;

let sum3 = 0;

for (let i = 0; i < n5; i++) {
    let term = 1.1 + 0.1 * i;
    sum3 += term * ((i % 2 === 0) ? 1 : -1);
}

console.log("for_13 (natija): " + sum3.toFixed(2));

// done


let n6 = 5;

let sum4 = 0;

for (let i = 1; i <= n6; i++) {
    let odd = 2 * i - 1;
    sum4 += odd;
    console.log("for_14 (hozirgi kvadrat): " + sum4);
}

// done


let a5 = 2.5;
let n7 = 4;

let power = 1;

for (let i = 0; i < n7; i++) {
    power *= a5;
}

console.log("for_15 (A^N): " + power.toFixed(2));

// done


let a6 = 2.5;
let n8 = 5;

let power1 = 1;

for (let i = 1; i <= n8; i++) {
    power1 *= a6;
    console.log("for_16 (A^" + i + "): " + power1.toFixed(2));
}

// done


let a7 = 2;
let n9 = 5;

let sum5 = 1;
let power2 = 1;

for (let i = 1; i <= n9; i++) {
    power2 *= a7;
    sum5 += power2;
}

console.log("for_17 (yig'indi): " + sum5);

// done


let a8 = 2;
let n10 = 5;

let sum6 = 1;
let power3 = 1;

for (let i = 1; i <= n10; i++) {
    power3 *= a8;
    sum6 += power3 * ((-1) ** i);
}

console.log("for_18 (natija): " + sum6);

// done


let n11 = 10;

let factorial = 1.0;

for (let i = 1; i <= n11; i++) {
    factorial *= i;
}

console.log("for_19 (N!): " + factorial);

// done


let n12 = 5;

let sum7 = 0.0;
let factorial1 = 1.0;

for (let i = 1; i <= n12; i++) {
    factorial1 *= i;
    sum7 += factorial1;
}

console.log("for_20 (1! + 2! + ... + N!): " + sum7);

// done
