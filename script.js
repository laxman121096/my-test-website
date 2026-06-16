let questions =
JSON.parse(localStorage.getItem("questions")) || [];

// SHUFFLE FUNCTION

function shuffleArray(array){

    for(let i=array.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=
        [array[j],array[i]];
    }

    return array;
}

// RANDOM QUESTIONS

let randomQuestions=[...questions];

shuffleArray(randomQuestions);

// VARIABLES

let currentQuestion=0;

let score=0;

let timeLeft=60;

let timer;

// STATUS TRACKING

let answeredQuestions=[];

let reviewQuestions=[];

// LOAD QUESTION

function loadQuestion(){

    // EXAM END

    if(currentQuestion>=randomQuestions.length){

        showResult();

        return;
    }

    // RESET TIMER

    clearInterval(timer);

    timeLeft=60;

    startTimer();

    // CURRENT QUESTION

    let q=randomQuestions[currentQuestion];

    // RANDOM OPTIONS

    let options=[...q.options];

    let correctAnswerText=
    q.options[q.answer];

    shuffleArray(options);

    q.newAnswer=
    options.indexOf(correctAnswerText);

    // TOTAL QUESTIONS

    document.getElementById("totalQuestions")
    .innerHTML=
    randomQuestions.length;

    // RIGHT PANEL

    let questionNumbers="";

    for(let i=0;i<randomQuestions.length;i++){

        let bgColor="#667eea";

        // CURRENT

        if(i===currentQuestion){

            bgColor="orange";
        }

        // ANSWERED

        if(answeredQuestions.includes(i)){

            bgColor="green";
        }

        // REVIEW

        if(reviewQuestions.includes(i)){

            bgColor="gold";
        }

        questionNumbers+=`
        <div
        class="number-box"
        style="background:${bgColor};">

            ${i+1}

        </div>
        `;
    }

    document.getElementById("questionNumbers")
    .innerHTML=questionNumbers;

    // QUESTION UI

    document.getElementById("quiz")
    .innerHTML=
    `
    <div class="question-box">

        <h2>
            Question
            ${currentQuestion+1}
            of
            ${randomQuestions.length}
        </h2>

        <h3 style="margin-top:20px;">
            ${q.question}
        </h3>

        ${options.map((opt,i)=>
        `
        <div
        class="option"
        onclick="selectOption(this,${i})">

            <label>

                <input
                type="radio"
                name="option"
                value="${i}">

                ${opt}

            </label>

        </div>
        `
        ).join("")}

        <!-- REVIEW BUTTON -->

        <button
        class="submit-btn"
        onclick="markReview()"
        style="
        background:orange;
        margin-top:20px;
        ">

            Mark For Review

        </button>

        <!-- NEXT BUTTON -->

        <button
        class="submit-btn"
        onclick="nextQuestion()">

            Next Question

        </button>

        <!-- SUBMIT BUTTON -->

        <button
        class="submit-btn"
        onclick="submitExam()"
        style="background:red;">

            Submit Exam

        </button>

    </div>
    `;
}

// SELECT OPTION

function selectOption(element,value){

    let allOptions=
    document.querySelectorAll(".option");

    allOptions.forEach((opt)=>{

        opt.classList.remove("selected");

    });

    element.classList.add("selected");

    element.querySelector("input").checked=true;
}

// MARK REVIEW

function markReview(){

    if(
        !reviewQuestions.includes(currentQuestion)
    ){

        reviewQuestions.push(currentQuestion);
    }

    currentQuestion++;

    loadQuestion();
}

// NEXT QUESTION

function nextQuestion(){

    let selected=
    document.querySelector(
    'input[name="option"]:checked'
    );

    // ANSWER CHECK

    if(selected){

        let answer=
        parseInt(selected.value);

        // SAVE ANSWERED STATUS

        if(
            !answeredQuestions.includes(
            currentQuestion)
        ){

            answeredQuestions.push(
            currentQuestion);
        }

        // SCORE

        if(
            answer===
            randomQuestions[currentQuestion]
            .newAnswer
        ){

            score++;
        }

    }

    // NEXT

    currentQuestion++;

    loadQuestion();
}

// TIMER

function startTimer(){

    document.getElementById("timer")
    .innerHTML=timeLeft;

    timer=setInterval(function(){

        timeLeft--;

        document.getElementById("timer")
        .innerHTML=timeLeft;

        if(timeLeft<=0){

            clearInterval(timer);

            nextQuestion();

        }

    },1000);
}

// SUBMIT EXAM

function submitExam(){

    showResult();

}

// RESULT

function showResult(){

    clearInterval(timer);

    let percentage=
    (
        score/randomQuestions.length
    )*100;

    let message="";

    if(percentage>=80){

        message="Excellent";

    }else if(percentage>=50){

        message="Good";

    }else{

        message="Need Improvement";
    }

    document.getElementById("quiz")
    .innerHTML=
    `
    <div
    class="question-box"
    style="text-align:center;">

        <h1>
            CBT Result Dashboard
        </h1>

        <br>

        <h2>
            Total Questions:
            ${randomQuestions.length}
        </h2>

        <h2 style="margin-top:15px;">
            Answered:
            ${answeredQuestions.length}
        </h2>

        <h2 style="margin-top:15px;">
            Review Marked:
            ${reviewQuestions.length}
        </h2>

        <h2 style="margin-top:15px;">
            Correct Answers:
            ${score}
        </h2>

        <h2 style="margin-top:15px;">
            Wrong Answers:
            ${randomQuestions.length-score}
        </h2>

        <h1
        style="
        margin-top:30px;
        color:green;
        ">

            ${percentage.toFixed(0)}%

        </h1>

        <h2 style="margin-top:20px;">
            ${message}
        </h2>

        <!-- RESTART -->

        <button
        class="submit-btn"
        onclick="restartExam()"
        style="margin-top:30px;">

            Re-Start Exam

        </button>

    </div>
    `;
}

// RESTART EXAM

function restartExam(){

    currentQuestion=0;

    score=0;

    answeredQuestions=[];

    reviewQuestions=[];

    randomQuestions=[...questions];

    shuffleArray(randomQuestions);

    loadQuestion();
}

// START

if(randomQuestions.length==0){

    document.getElementById("quiz")
    .innerHTML=
    `
    <div class="question-box">

        <h2>
            No Questions Added
        </h2>

    </div>
    `;

}else{

    loadQuestion();

}