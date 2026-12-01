const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

//* 1. กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50 .filter
//* 2. ให้เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10% .map
//* 3. ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2 .reduce
//* 4. ให้นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ Console ในรูปแบบ console.log "ผลรวมของคะแนนทั้งหมดคือ: [ผลรวม]" 

// เริ่มเขียนโค้ดตรงนี้
const over50 = students.filter((student) => student.score > 50);
const addscore10 = over50.map((student) => student.score * 1.1);
const totalscore = addscore10.reduce((acc, curr) => acc + curr,0)
console.log(`Total score is ${totalscore}`)
