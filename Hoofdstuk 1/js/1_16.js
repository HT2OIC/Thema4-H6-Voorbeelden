function getFibonacciNumbers(n) {
    if (n <= 0) return [];
    if (n == 1) return [0];
    const arrFib = [];
    arrFib[0] = 0;
    arrFib[1] = 1;
    for (let i = 2; i < n; i++) {
       arrFib[i] = arrFib[i - 2] + arrFib[i - 1];
    }
    return arrFib;
}
console.log(getFibonacciNumbers(5))