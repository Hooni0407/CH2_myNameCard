const students = [
  { name: "이수영", age: "17", day: "토", isMember: true, hasCoupon: true },
  { name: "김칸트", age: "30", day: "화", isMember: true, hasCoupon: false },
  { name: "박건강", age: "70", day: "일", isMember: false, hasCoupon: true },
  { name: "최하늘", age: "45", day: "수", isMember: false, hasCoupon: false },
];

console.table(students);

// 함수===============================================================
// 5단계 1번 문제
console.log(`호이스팅 확인: ${getBaseFee(17)}`);

function getBaseFee(age) {
  if (Number.isNaN(Number(age))) {
    return null;
  }
  if (age < 20) {
    return 40000;
  }
  if (age < 65) {
    return 60000;
  }
  return 30000;
}

function getWeekendFee(day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
}

// 확인 질문
// console.log(applyDiscount("17", "토", true, true));
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) {
    return fee;
  }

  let Salefee = Math.round(fee * 0.9);

  if (hasCoupon) {
    Salefee -= 5000;
  }
  return Salefee;
}

function calcFee(ageText, day, isMember, hasCoupon) {
  const baseFee = getBaseFee(Number(ageText));
  if (baseFee === null) {
    return null;
  }
  return applyDiscount(baseFee + getWeekendFee(day), isMember, hasCoupon)
}
// ↑함수===============================================================

// 5단계 2번 문제
console.log(`이수영: ${calcFee("17", "토", true, true)}원`);

// 5단계 3번 문제
console.log(`김간트: ${calcFee("30", "화", true)}원`);

// 5단계 4번 문제
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`);

// 6단계 1번 문제===========================================================================
const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
  { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
  { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];

// 6단계 2번 문제
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });
console.log("=== 수강생 명단 ===")
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);

// 6단계 3번 문제
console.log(members.length, members[0], members.at(-1));

// 6단계 4번 문제
function forEachMember(list, action) {
  for (member of list) {
    action(member);
  }
}

forEachMember(members, (member) => console.log(member.name));

// 6단계 5번 문제
const names = [];
const fees = [];

forEachMember(members, (m) => {
  names.push(m.name);

  const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);

  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요`);
    return;
  }

  fees.push(fee);
  console.log(`${m.name}: ${fee}원`);
});

// 6단계 6번 문제
let total = 0;
for (const fee of fees) {
  total += fee;
}

const average = Math.round(total / fees.length);
console.log(`계산 완료 ${fees.length}명 · 합계 ${total.toLocaleString("ko-KR")}원 · 평균 ${average.toLocaleString("ko-KR")}원`);

// 6단계 7번 문제
console.log(members.includes("박건강"));
console.log(members.indexOf("최하늘"));
console.log(members.indexOf("강하늘"));
console.table(members)

// 6단계 8번 문제
const first_members = members.slice(1, 5);
console.table(first_members)

// 7단계
const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

// 7단계 1번 문제
center.phone = "02-765-4321";

// 7단계 2번 문제
delete center.memo;

// 7단계 3번 문제
center.openTime = "06:00";

// 7단계 4번 문제
center.courses.push("필라테스")

// 7단계 5번 문제
center.monthlyTotal = total

// 7단계 6번 문제
const json = JSON.stringify(center);
console.log(json);

// 7단계 7번 문제
const saved = JSON.parse(json);
console.log(typeof json, typeof saved);

// 7단계 7번 문제
console.log(saved.name, saved.courses.length, saved.courses.at(-1), saved.monthlyTotal.toLocaleString());
// console.clear();
// 7단계 8번 문제
console.log(json);
console.log(typeof json, typeof saved);
console.log(`${saved.name} 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString()}원`);

// center를 const로 선언했는데도 속성을 바꿀 수 있는 이유를 생각해 보세요.
// json 문자열로 변환 해서