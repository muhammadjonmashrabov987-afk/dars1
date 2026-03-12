// 1
// let i = [1, 2]; i.push(3); 
// console.log("push natijasi:", i.length); 


// 2
// let i = ["olma", "anor"]; let olingan = i.pop();
// console.log("pop olingan element:", olingan); 


// // 3
// let i = [10, 20]; i.unshift(5);
// console.log("3. unshift birinchi element:", i[0]); 


// 4
let i= ["A", "B", "C"]; i.shift();
console.log("4. shift keyingi element:", i[0]); 


// 5
let a5 = ["JS", "Python", "PHP"];
console.log("5. indexOf 'Python':", a5.indexOf("Python")); 



// 6
let a6 = [1, 5, 8];
console.log("6. includes 5:", a6.includes(5));


// 7
let a7 = [5, 12, 8, 130];
console.log("7. find (>10):", a7.find(n => n > 10)); 


// 8
let a8 = [10, 20, -5, 30];
console.log("8. findIndex (manfiy):", a8.findIndex(n => n < 0)); 


// 9
let a9 = ["a", "b", "c", "d"];
console.log("9. slice (1, 3):", a9.slice(1, 3)); 

// 10
let a10 = [1, 2, 3]; a10.splice(1, 1, "X");
console.log("10. splice natijasi:", a10); 


// 11
let a11 = [1, 2].concat([3, 4]);
console.log("11. concat uzunligi:", a11.length); 


// 12
let a12 = [1, 2, 3]; a12.reverse();
console.log("12. reverse boshlang'ich:", a12[0]);


// 13
let s13 = 0; [1, 2, 3].forEach(n => s13 += n * n);
console.log("13. forEach kvadratlar yig'indisi:", s13); 


// 14
let a14 = [1, 2, 3].map(n => n * 2);
console.log("14. map natija[1]:", a14[1]); 


// 15
let a15 = [1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0);
console.log("15. filter juftlar:", a15);


// 16
let a16 = [1, 2, 3, 4].reduce((p, c) => p * c, 1);
console.log("16. reduce ko'paytma:", a16); 


// 17
let a17 = [10, 5, 80, 2].sort((a, b) => b - a);
console.log("17. sort eng kattasi:", a17[0]); 


// 18
let a18 = ["2024", "05", "20"];
console.log("18. join sana:", a18.join("-")); 