const quizData = [
    {
        question: "1. JavaScript me == aur === ka farq kya hai?",
        a: "Dono same hain",
        b: "== value check karta hai, === value aur type dono check karta hai",
        c: "=== sirf type check karta hai",
        d: "== sirf type check karta hai",
        correct: "b"
    },
    {
        question: "2. JavaScript me const variable ko dobara reassign kiya ja sakta hai?",
        a: "Haan, hamesha",
        b: "Nahi",
        c: "Sirf numbers ke liye",
        d: "Sirf objects ke liye",
        correct: "b"
    },
    {
        question: "3. Array ke last me element add karne ka method konsa hai?",
        a: "shift()",
        b: "pop()",
        c: "push()",
        d: "unshift()",
        correct: "c"
    },
    {
        question: "4. Agar function me return na ho to wo kya karega?",
        a: "0 return karega",
        b: "null return karega",
        c: "undefined return karega",
        d: "Error throw karega",
        correct: "c"
    },
    {
        question: "5. For...of loop kis ke liye use hota hai?",
        a: "Objects ke properties ke liye",
        b: "Arrays aur strings ke values ke liye",
        c: "Sirf numbers ke liye",
        d: "Functions ke liye",
        correct: "b"
    },
    {
        question: "6. JavaScript ka default data type numbers ke liye kya hota hai?",
        a: "Integer",
        b: "Float",
        c: "Number",
        d: "Decimal",
        correct: "c"
    },
    {
        question: "7. typeof null ka result kya aata hai?",
        a: "\"null\"",
        b: "\"undefined\"",
        c: "\"object\"",
        d: "\"boolean\"",
        correct: "c"
    },
    {
        question: "8. Array ke start me element add karne ka method?",
        a: "push()",
        b: "unshift()",
        c: "shift()",
        d: "pop()",
        correct: "b"
    },
    {
        question: "9. JavaScript me string ko number me convert karne ka function konsa hai?",
        a: "Number()",
        b: "parseStr()",
        c: "toNumber()",
        d: "int()",
        correct: "a"
    },
    {
        question: "10. 5 + \"5\" ka output kya hoga?",
        a: "10",
        b: "\"10\"",
        c: "\"55\"",
        d: "Error",
        correct: "c"
    },
    {
        question: "11. 5 - \"2\" ka output kya hoga?",
        a: "\"52\"",
        b: "3",
        c: "NaN",
        d: "\"3\"",
        correct: "b"
    },
    {
        question: "12. JavaScript me NaN ka kya matlab hai?",
        a: "Not a Null",
        b: "Not a Number",
        c: "Negative a Number",
        d: "Null and Nothing",
        correct: "b"
    },
    {
        question: "13. Array ka length property kya return karti hai?",
        a: "Last element",
        b: "Number of elements",
        c: "Index of last element",
        d: "Array type",
        correct: "b"
    },
    {
        question: "14. JavaScript me loop break karne ka keyword?",
        a: "stop",
        b: "exit",
        c: "break",
        d: "continue",
        correct: "c"
    },
    {
        question: "15. JavaScript me continue ka kya kaam hai?",
        a: "Loop ko end karna",
        b: "Next iteration skip karna",
        c: "Loop restart karna",
        d: "Error throw karna",
        correct: "b"
    },
    {
        question: "16. JavaScript me default Boolean value kya hoti hai?",
        a: "true",
        b: "false",
        c: "0",
        d: "null",
        correct: "b"
    },
    {
        question: "17. Object me property access karne ke 2 tarike kaunse hain?",
        a: "Dot notation aur bracket notation",
        b: "Hash aur key",
        c: "Arrow aur normal",
        d: "Function aur variable",
        correct: "a"
    },
    {
        question: "18. JavaScript me function define karne ka sahi tareeqa?",
        a: "function = myFunc() {}",
        b: "function myFunc() {}",
        c: "def myFunc() {}",
        d: "func: myFunc() {}",
        correct: "b"
    },
    {
        question: "19. JavaScript me Math.random() kya karta hai?",
        a: "Random integer deta hai",
        b: "0 aur 1 ke beech random number deta hai",
        c: "Sirf 0 deta hai",
        d: "Sirf 1 deta hai",
        correct: "b"
    },
    {
        question: "20. JavaScript ka code execute hone ka order kya hota hai?",
        a: "Bottom to top",
        b: "Left to right",
        c: "Top to bottom",
        d: "Random",
        correct: "c"
    }
];


let quiz = document.getElementById('quiz');
let answerEls = document.querySelectorAll('.answer');
let questionEl = document.getElementById('question');
let a_text = document.getElementById('a_text');
let b_text = document.getElementById('b_text');
let c_text = document.getElementById('c_text');
let d_text = document.getElementById('d_text');
let submitBtn = document.getElementById('submit');

let currentQuiz = 0;
let score = 0;

// 🔹 Load first question
loadQuiz();

function loadQuiz() {
    deselectAnswer();
    let currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

// 🔹 Unselect answers
function deselectAnswer() {
    answerEls.forEach(answer => answer.checked = false);
}

// 🔹 Get selected answer
function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) answer = answerEl.id;
    });
    return answer;
}

// 🔹 Submit click event
submitBtn.addEventListener('click', () => {
    let answer = getSelected();

    if (answer) {
        if (answer === quizData[currentQuiz].correct) score++;
        currentQuiz++;

        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quiz.innerHTML = `
                <h2>🎉 Quiz Finished!</h2>
                <p>Your Score: <strong>${score}/${quizData.length}</strong></p>
                <p>📊 Percentage: <strong>${((score / quizData.length) * 100).toFixed(2)}%</strong></p>
                <button onclick="location.reload()">Restart Quiz</button>
            `;
        }
    } else {
        alert("⚠️ Please select an option before continuing!");
    }
});