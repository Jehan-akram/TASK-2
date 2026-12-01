
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }
  static #checkNumber(value, label) {
    if (value === "" || value === null || value === undefined) {
      throw new Error(`حقل ${label} فارغ، من فضلك املأه`);
    }
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error(`${label} لازم تكون رقم`);
    }
    if (num < 0 || num > 100) {
      throw new Error(`${label} لازم تكون بين 0 و 100`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب فارغ، من فضلك اكتبه");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = Student.#checkNumber(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = Student.#checkNumber(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = Student.#checkNumber(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = Student.#checkNumber(value, "نسبة الحضور"); }
  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];
const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
  try {
    errorBox.textContent = ""; 
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );
    studentsList.push(student);

    const div = document.createElement("div");
    div.className = "student-item";
    div.textContent = `${student.name} (المتوسط: ${student.average.toFixed(2)})`;
    studentsBox.appendChild(div);

    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

mercyBtn.onclick = function () {
  try {
    errorBox.textContent = "";
    const mercyStudents = studentsList.filter(s => s.average >= 40 && s.average < 50);
    const newAverages = mercyStudents.map(s => s.average + 5);
    const total = newAverages.reduce((sum, avg) => sum + avg, 0);
    const overall = mercyStudents.length > 0 ? total / mercyStudents.length : 0;
    const names = mercyStudents.map(s => s.name).join("، ");
    reportBox.innerHTML = `
      <p>عدد الطلاب المستفيدين من الرأفة: <strong>${mercyStudents.length}</strong></p>
      <p>الأسماء: <strong>${names || "لا يوجد"}</strong></p>
      <p>المتوسط العام الجديد: <strong>${overall.toFixed(2)}</strong></p>
    `;
  } catch (error) {
    errorBox.textContent = error.message;
  }
};