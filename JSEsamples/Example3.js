// let today=new Date();
// console.log("date",today);

let students=["deepak","anjali","rahul"]
// console.log(students);
// students.push("sita");
// console.log(students);
// students.unshift("amit");
// console.log(students);
// students.splice(2,1,"raj");
// console.log(students);
// students.pop("deepak");
// console.log(students);

// for(let student of students) {
//     console.log(student);
// }

// let rn=101;
// while(rn<=103) {
//     console.log("Roll no",rn);
//     rn++
// }

// let floor=1;
// do{
//     console.log("hostel Floor",floor);
//     floor++;
// } while(floor<=3);


// console.log("Round 4.7:", Math.round(4.7));    // 5
// console.log("Round 4.3:", Math.round(4.3));    // 4
// console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
// console.log("Floor 4.9:", Math.floor(4.9));    // 4
// console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
// console.log("Absolute of -25:", Math.abs(-25)); // 25
// console.log("2^3:", Math.pow(2, 3));           // 8
// console.log("Square root of 49:", Math.sqrt(49)); // 7

let studentMap=new Map();
studentMap.set("101",{name:"Deepak",dept:"CSE"});
studentMap.set("102",{name:"anjali",dept:"ECE"});
studentMap.set("103",{name:"Rahul",dept:"MECH"});
console.log("student 101:",studentMap.get("101"));
console.log("student 102:",studentMap.get("102"));