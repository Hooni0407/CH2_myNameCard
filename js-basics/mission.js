// 1단게
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText} / 강좌: ${course} (${day}요일)`);

// 2단계
let age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup = "";
let baseFee = 0;

if (age <= "19") {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= "65") {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본요금: ${baseFee}원`);

// 3단계
let dayType = "";
let addFee = 0;

switch (day) {
  case "토":
  case "일":
    dayType = "주말반";
    addFee = 5000;
    break;
  default:
    dayType = "평일반";
    addFee = 0;
}

let Fee = baseFee + addFee;

let finalFee = isMember ? Math.round(Fee * 0.9) : Fee;

let member = isMember ? "회원" : "비회원";

console.log(`수영기초 ${dayType} . ${member} → 월 수강료 ${finalFee}원`);

// 4단계
let total = 0;
for (let months = 1; months < 10; months++) {
  total += finalFee;
  console.log(`${months}개월: ${total}원`);
}

total = 0;
months = 0;
while (total <= 300000) {
  total += finalFee;
  months++;
  if (total > 300000) {
    break;
  }
}

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);
