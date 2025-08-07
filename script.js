function sumDistinctElements(set1, set2) {
    let sum = 0
    for (let i = 0; i < set1.length; i++) {
        if (!set2.includes(set1[i])) {
            sum += set1[i];
        }
    }
    
    for (let i = 0; i < set2.length; i++) {
        if (!set1.includes(set2[i])) {
            sum += set2[i];
        }
    }
    
    return sum;
}


const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log(sumDistinctElements(set1, set2));

// problem 2
function dotProductProcedure(v1, v2, ps) {
    ps.value = 0;
    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}

function checkOrthogonalVectors(vectors) {
    const result = [];
    const ps = { value: 0 };
    
    for (let i = 0; i < vectors.length; i++) {
        const [v1, v2] = vectors[i];
        dotProductProcedure(v1, v2, ps);
        result.push(ps.value === 0);
    }
    
    return result;
}

const vectorPairs = [
    [[1, 0], [0, 1]],
    [[1, 2], [2, -1]],
    [[1, 1], [1, 1]]   
];

console.log(checkOrthogonalVectors(vectorPairs));