



function testSolution() {
    
        const input1 = {
        "2020-01-01": 4, 
        "2020-01-02": 4, 
        "2020-01-03": 6,
        "2020-01-04": 8, 
        "2020-01-05": 2, 
        "2020-01-06": -6,
        "2020-01-07": 2, 
        "2020-01-08": -2 
    };
    
const expected1 = {
        "Mon": -6,
        "Tue": 2,
        "Wed": 2, 
        "Thu": 4,
        "Fri": 6,
        "Sat": 8,
        "Sun": 2
    };
    
    const result1 = solution(input1);
    console.log("Test Case 1:", JSON.stringify(result1) === JSON.stringify(expected1) ? "PASS" : "FAIL");
    console.log("Expected:", expected1);
    console.log("Actual:", result1);
    
   
        const input2 = {
        "2020-01-01": 6,
        "2020-01-04": 12, 
        "2020-01-05": 14, 
        "2020-01-06": 2, 
        "2020-01-07": 4 
    };
    
const expected2 = {
        "Mon": 2,
        "Tue": 4,
        "Wed": 6,
        "Thu": 8, 
        "Fri": 10, 
        "Sat": 12,
        "Sun": 14
    };
    
const result2 = solution(input2);
        console.log("Test Case 2:", JSON.stringify(result2) === JSON.stringify(expected2) ? "PASS" : "FAIL");
         console.log("Expected:", expected2);
        console.log("Actual:", result2);
    
    
    const input3 = {
        "2020-01-06": 10, 
        "2020-01-05": 20 
    };
    
        const expected3 = {
        "Mon": 10,
        "Tue": 15,
        "Wed": 15, 
        "Thu": 15,
        "Fri": 15,
        "Sat": 15,
        "Sun": 20
    };
    
  const result3 = solution(input3);
console.log("Test Case 3:", JSON.stringify(result3) === JSON.stringify(expected3) ? "PASS" : "FAIL");
    console.log("Expected:", expected3);
    console.log("Actual:", result3);
    
   
        const input4 = {
        "2020-01-05": 1, 
        "2020-01-06": 2, 
        "2020-01-07": 3, 
        "2020-01-08": 4,
        "2020-01-09": 5, 
        "2020-01-10": 6, 
        "2020-01-11": 7 
    };
    
    const expected4 = {
        "Mon": 2,
        "Tue": 3,
        "Wed": 4,
        "Thu": 5,
        "Fri": 6,
        "Sat": 7,
        "Sun": 1
    };
    
const result4 = solution(input4);
    console.log("Test Case 4:", JSON.stringify(result4) === JSON.stringify(expected4) ? "PASS" : "FAIL");
                console.log("Expected:", expected4);
    console.log("Actual:", result4);
}

testSolution();