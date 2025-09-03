const fs = require('fs');

// Function to convert a number from any base to decimal
function baseToDecimal(value, base) {
    return parseInt(value, base);
}

// Function to perform Lagrange interpolation and find the constant term
function lagrangeInterpolation(points, k) {
    let constant = 0;
    
    // We only need the first k points for interpolation
    const selectedPoints = points.slice(0, k);
    
    // Calculate the constant term (y-intercept) using Lagrange interpolation
    for (let i = 0; i < selectedPoints.length; i++) {
        let xi = selectedPoints[i].x;
        let yi = selectedPoints[i].y;
        
        // Calculate the Lagrange basis polynomial Li(0)
        let li = 1;
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                let xj = selectedPoints[j].x;
                // Li(0) = product of (-xj) / (xi - xj) for all j != i
                li *= (-xj) / (xi - xj);
            }
        }
        
        // Add this term's contribution to the constant
        constant += yi * li;
    }
    
    return Math.round(constant);
}

// Main function to solve the problem
function solveShamirSecret(jsonData) {
    const n = jsonData.keys.n;
    const k = jsonData.keys.k;
    
    console.log(`Number of roots provided (n): ${n}`);
    console.log(`Minimum roots required (k): ${k}`);
    console.log(`Polynomial degree (m): ${k - 1}`);
    
    // Extract and convert all points
    const points = [];
    
    for (let key in jsonData) {
        if (key !== 'keys') {
            const x = parseInt(key); // x-coordinate is the key
            const base = parseInt(jsonData[key].base);
            const value = jsonData[key].value;
            const y = baseToDecimal(value, base); // Convert y-coordinate from given base to decimal
            
            points.push({ x: x, y: y });
            console.log(`Point: (${x}, ${y}) [Original: base ${base}, value "${value}"]`);
        }
    }
    
    // Sort points by x-coordinate for consistency
    points.sort((a, b) => a.x - b.x);
    
    // Find the constant term (secret) using Lagrange interpolation
    const secret = lagrangeInterpolation(points, k);
    
    console.log(`\nThe constant term (secret) is: ${secret}`);
    
    return secret;
}

// Function to read JSON file and solve
function solveFromFile(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        const jsonData = JSON.parse(data);
        
        console.log('Input JSON data:');
        console.log(JSON.stringify(jsonData, null, 2));
        console.log('\n' + '='.repeat(50));
        
        return solveShamirSecret(jsonData);
    } catch (error) {
        console.error('Error reading or parsing file:', error.message);
        return null;
    }
}

// Example usage with the new larger test case
const largeTestCase = {
    "keys": {
        "n": 10,
        "k": 7
    },
    "1": {
        "base": "6",
        "value": "13444211440455345511"
    },
    "2": {
        "base": "15",
        "value": "aed7015a346d635"
    },
    "3": {
        "base": "15",
        "value": "6aeeb69631c227c"
    },
    "4": {
        "base": "16",
        "value": "e1b5e05623d881f"
    },
    "5": {
        "base": "8",
        "value": "316034514573652620673"
    },
    "6": {
        "base": "3",
        "value": "2122212201122002221120200210011020220200"
    },
    "7": {
        "base": "3",
        "value": "20120221122211000100210021102001201112121"
    },
    "8": {
        "base": "6",
        "value": "20220554335330240002224253"
    },
    "9": {
        "base": "12",
        "value": "45153788322a1255483"
    },
    "10": {
        "base": "7",
        "value": "1101613130313526312514143"
    }
};

console.log('=== SOLVING LARGE TEST CASE ===');
const result = solveShamirSecret(largeTestCase);
console.log(`\nFINAL ANSWER: ${result}`);

// Export functions for use in other files
module.exports = {
    solveShamirSecret,
    solveFromFile,
    baseToDecimal,
    lagrangeInterpolation
};