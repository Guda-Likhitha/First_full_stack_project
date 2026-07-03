let quizQuestion=[
    {
        id:"qa-1",
        question:"What is the full form of JSON?",
        options: [
            "JavaScript Object Notation",
            "JavaSelenium Operator Notation",
            "JavaScript Operator Notation",
            "None of these",
        ],
        correctAnswer : "JavaScript Object Notation",
    },
    {
        id:"qa-2",
        question:"What is the full form of DOM?",
        options: [
            "Data Object Model",
            "Document Object Model",
            "Document operator modulation",
            "None of these",
        ],
        correctAnswer : "Document Object Model",
    }, 
    {
        id:"qa-3",
        question:"What is the full form of TDZ?",
        options: [
            "Temporary Dead Zone",
            "Time Dead Zone",
            "Time Danger Zone",
            "Temporal Dead Zone",
        ],
        correctAnswer : "Temporal Dead Zone",  
    },
    {
        id:"qa-4",
        question:"What is the full form of JS?",
        options: [
            "Java Selenium",
            "J Spiders",
            "Java Script",
            "None of the above",
        ],
        correctAnswer : "Java Script",  
    },
    {
    id: "qa-5",
    question: "Which keyword is used to declare a block-scoped variable in JavaScript?",
    options: [
        "var",
        "let",
        "const",
        "Both let and const",
    ],
    correctAnswer: "Both let and const",
},
{
    id: "qa-6",
    question: "Which method is used to convert a JavaScript object into a JSON string?",
    options: [
        "JSON.parse()",
        "JSON.stringify()",
        "JSON.convert()",
        "JSON.object()",
    ],
    correctAnswer: "JSON.stringify()",
},
{
    id: "qa-7",
    question: "Which method converts a JSON string into a JavaScript object?",
    options: [
        "JSON.stringify()",
        "JSON.parse()",
        "JSON.convert()",
        "parseJSON()",
    ],
    correctAnswer: "JSON.parse()",
},
{
    id: "qa-8",
    question: "Which of the following is a best practice for naming variables?",
    options: [
        "Use meaningful names",
        "Use random letters",
        "Use only single characters",
        "Use uppercase for every variable",
    ],
    correctAnswer: "Use meaningful names",
},
{
    id: "qa-9",
    question: "Which HTML attribute improves accessibility for images?",
    options: [
        "title",
        "src",
        "alt",
        "href",
    ],
    correctAnswer: "alt",
},
{
    id: "qa-10",
    question: "Which event is triggered when a user clicks an HTML element?",
    options: [
        "onhover",
        "onchange",
        "onclick",
        "onsubmit",
    ],
    correctAnswer: "onclick",
},
{
    id: "qa-11",
    question: "What is the preferred way to add JavaScript to an HTML page?",
    options: [
        "Inline JavaScript",
        "Internal JavaScript",
        "External JavaScript file",
        "Inside CSS",
    ],
    correctAnswer: "External JavaScript file",
},
{
    id: "qa-12",
    question: "Which operator checks both value and data type in JavaScript?",
    options: [
        "==",
        "=",
        "===",
        "!=",
    ],
    correctAnswer: "===",
},
{
    id: "qa-13",
    question: "Which function is used to select an element by its ID?",
    options: [
        "querySelectorAll()",
        "getElementsByClassName()",
        "getElementById()",
        "getElementsByTagName()",
    ],
    correctAnswer: "getElementById()",
},
{
    id: "qa-14",
    question: "Which of the following helps improve website performance?",
    options: [
        "Compressing images",
        "Using large unoptimized files",
        "Adding unnecessary scripts",
        "Ignoring browser caching",
    ],
    correctAnswer: "Compressing images",
},
{
    id: "qa-15",
    question: "Which keyword is used to define a constant in JavaScript?",
    options: [
        "var",
        "let",
        "const",
        "static",
    ],
    correctAnswer: "const",
},
{
    id: "qa-16",
    question: "What does DOM stand for?",
    options: [
        "Document Object Model",
        "Data Object Management",
        "Document Oriented Module",
        "Digital Object Model",
    ],
    correctAnswer: "Document Object Model",
},
{
    id: "qa-17",
    question: "Which method adds an element to the end of an array?",
    options: [
        "pop()",
        "shift()",
        "push()",
        "concat()",
    ],
    correctAnswer: "push()",
},
{
    id: "qa-18",
    question: "Which method removes the last element from an array?",
    options: [
        "pop()",
        "push()",
        "shift()",
        "splice()",
    ],
    correctAnswer: "pop()",
},
{
    id: "qa-19",
    question: "Why should you avoid global variables whenever possible?",
    options: [
        "They improve performance",
        "They can cause naming conflicts and bugs",
        "They reduce memory usage",
        "They make debugging easier",
    ],
    correctAnswer: "They can cause naming conflicts and bugs",
},
{
    id: "qa-20",
    question: "Which of the following is considered a JavaScript best practice?",
    options: [
        "Write reusable functions",
        "Repeat the same code everywhere",
        "Use inline styles for everything",
        "Ignore code formatting",
    ],
    correctAnswer: "Write reusable functions",
},
{
    id: "qa-21",
    question: "Which keyword is used to handle errors in JavaScript?",
    options: [
        "catch",
        "try",
        "throw",
        "try...catch",
    ],
    correctAnswer: "try...catch",
},
{
    id: "qa-22",
    question: "Which loop is best suited for iterating over array elements?",
    options: [
        "for...of",
        "goto",
        "repeat",
        "while(true)",
    ],
    correctAnswer: "for...of",
},
{
    id: "qa-23",
    question: "Which CSS property is commonly used to create responsive layouts?",
    options: [
        "float",
        "display: flex",
        "visibility",
        "z-index",
    ],
    correctAnswer: "display: flex",
},
{
    id: "qa-24",
    question: "Which of the following improves code readability?",
    options: [
        "Meaningful comments and indentation",
        "Very long functions",
        "Random variable names",
        "Removing all whitespace",
    ],
    correctAnswer: "Meaningful comments and indentation",
},
{
    id: "qa-25",
    question: "What is the purpose of the defer attribute in a script tag?",
    options: [
        "Loads JavaScript after HTML parsing",
        "Executes JavaScript before HTML",
        "Disables JavaScript",
        "Makes JavaScript asynchronous only",
    ],
    correctAnswer: "Loads JavaScript after HTML parsing",
},
];

let questionElement = document.getElementById("question")
let optionElement = document.getElementById("option")
let scoreElement = document.getElementById("score")
let btnA=document.getElementById("btnA")
let currentQuestion = 0;
let score=0;

function displayQuestion(){
    let {question,options,correctAnswer} = quizQuestion[currentQuestion]
    console.log(question,options,correctAnswer);
    questionElement.textContent=question;
    
    options.map((opt)=>{
        let btn=document.createElement("button");
        btn.textContent=opt;
        btn.setAttribute("class","optionButtons");
        optionElement.append(btn);

        btn.addEventListener("click",()=>{
            if (opt == correctAnswer){
            btn.style.backgroundColor="green"; 
            score+=1;
              
        }
else{
        btn.style.backgroundColor="red"; 
        score-=0.25;
    }
    scoreElement.textContent = `Score:${score}/${quizQuestion.length}`;
    let allButtons=document.querySelectorAll(".optionButtons");
    allButtons.forEach((v) => {v.disabled = true});
    setTimeout(() => {
    nextQuestion();
    }, 1000);
});
});
}   

displayQuestion();

function nextQuestion(){
    currentQuestion++;
    optionElement.textContent="";
    if(currentQuestion == quizQuestion.length){
        // questionElement.textContent='Quiz completed Successfully';
        // questionElement.textContent='Your final Score is'
        questionElement.innerHTML = `
<h2>🎉 Quiz Completed!</h2>
<p>Your Final Score: ${score}/${quizQuestion.length}</p>
`;

optionElement.innerHTML = "";
scoreElement.innerHTML = "";
btnA.style.display = "none";
        
    }
    else{
        displayQuestion()
    }
}    


