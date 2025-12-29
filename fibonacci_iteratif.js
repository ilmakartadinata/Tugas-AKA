function hitungFibonacciIteratif(n) {
    if (n < 0) return 0n;
    if (n <= 1) return BigInt(n);

    let suku1 = 0n;
    let suku2 = 1n;
    let hasil = 0n;

    for (let i = 2; i <= n; i++) {
        hasil = suku1 + suku2;
        suku1 = suku2;
        suku2 = hasil;
    }

    return hasil;
}

module.exports = hitungFibonacciIteratif;