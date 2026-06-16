let questions = JSON.parse(localStorage.getItem("questions")) || [];

function saveData(){
    localStorage.setItem("questions", JSON.stringify(questions));
}

function addQuestion(){

    let question = document.getElementById("question").value;
    let opt1 = document.getElementById("opt1").value;
    let opt2 = document.getElementById("opt2").value;
    let opt3 = document.getElementById("opt3").value;
    let opt4 = document.getElementById("opt4").value;
    let answer = document.getElementById("answer").value;

    if(question=="" || opt1=="" || opt2=="" || opt3=="" || opt4=="" || answer==""){
        alert("Fill all fields");
        return;
    }

    questions.push({
        question:question,
        options:[opt1,opt2,opt3,opt4],
        answer:answer
    });

    saveData();

    clearForm();

    loadQuestions();

    alert("Question Added");
}

function loadQuestions(){

    let questionList = document.getElementById("questionList");

    questionList.innerHTML = "";

    questions.forEach((q,index)=>{

        questionList.innerHTML += `
        <div class="question-box">

            <h3>${index+1}. ${q.question}</h3>

            <p>1. ${q.options[0]}</p>
            <p>2. ${q.options[1]}</p>
            <p>3. ${q.options[2]}</p>
            <p>4. ${q.options[3]}</p>

            <p><b>Correct:</b> Option ${parseInt(q.answer)+1}</p>

            <button class="edit-btn" onclick="editQuestion(${index})">
            Edit
            </button>

            <button class="delete-btn" onclick="deleteQuestion(${index})">
            Delete
            </button>

        </div>
        `;
    });

}

function deleteQuestion(index){

    if(confirm("Delete this question?")){

        questions.splice(index,1);

        saveData();

        loadQuestions();

    }

}

function editQuestion(index){

    let q = questions[index];

    document.getElementById("question").value = q.question;

    document.getElementById("opt1").value = q.options[0];
    document.getElementById("opt2").value = q.options[1];
    document.getElementById("opt3").value = q.options[2];
    document.getElementById("opt4").value = q.options[3];

    document.getElementById("answer").value = q.answer;

    questions.splice(index,1);

    saveData();

    loadQuestions();

}

function clearForm(){

    document.getElementById("question").value = "";
    document.getElementById("opt1").value = "";
    document.getElementById("opt2").value = "";
    document.getElementById("opt3").value = "";
    document.getElementById("opt4").value = "";

    document.getElementById("answer").value = "";

}

loadQuestions();