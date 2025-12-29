function hitungFibonacciRekursif(n) {
    if (n <= 1) return BigInt(n);

    return hitungFibonacciRekursif(n - 1) + hitungFibonacciRekursif(n - 2);
}

module.exports = hitungFibonacciRekursif;