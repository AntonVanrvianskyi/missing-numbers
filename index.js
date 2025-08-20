function findMissingNumbers(sequence, N) {
    const expectedSum = (N * (N + 1)) / 2;
    const expectedSquares = (N * (N + 1) * (2 * N + 1)) / 6;

    let actualSum = 0;
    let actualSquares = 0;

    for (let num of sequence) {
        actualSum += num;
        actualSquares += num * num;
    }

    const sumMissing = expectedSum - actualSum;
    const sumSquaresMissing = expectedSquares - actualSquares;

    const productMissing = (sumMissing * sumMissing - sumSquaresMissing) / 2;

    const discriminant = sumMissing * sumMissing - 4 * productMissing;

    const a = (sumMissing + Math.sqrt(discriminant)) / 2;
    const b = sumMissing - a;

    return [a, b].sort((x, y) => x - y);
}

const N = 10;
const fullSeq = Array.from({ length: N }, (_, i) => i + 1);

const sequence = fullSeq.filter(n => n !== 2 && n !== 3);

console.log(findMissingNumbers(sequence, N));
