function result() {
    let PIS = parseInt(document.getElementById('PIS').value);
    let ADD = parseInt(document.getElementById('ADD').value);
    let CLA = parseInt(document.getElementById('CLA').value);
    let PSC = parseInt(document.getElementById('PSC').value);
    let TE = parseInt(document.getElementById('TE').value);

    let total = PIS + ADD + CLA + PSC + TE;
    let average = total / 5;

    let grade;
    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    let resultElement = document.getElementById('result');
    let averageElement = document.getElementById('average');
    let gradeElement = document.getElementById('grade');

    averageElement.textContent = "Average: " + average.toFixed(2);
    gradeElement.textContent = "Grade: " + grade;

    if (grade === "A") {
        gradeElement.classList.add('grade-a');
        gradeElement.classList.remove('grade-b', 'grade-c');
    } else if (grade === "B") {
        gradeElement.classList.add('grade-b');
        gradeElement.classList.remove('grade-a', 'grade-c');
    } else {
        gradeElement.classList.add('grade-c');
        gradeElement.classList.remove('grade-a', 'grade-b');
    }
}