// select element
let QuizContainer = document.querySelector(".quiz-app");
let countQuestions = document.querySelector(".count span");
let bulletsContainer = document.querySelector(".bullets");
let bulletes = document.querySelector(".bullets .spans");
let quizTitle = document.querySelector(".quiz-title");
let answerArea = document.querySelector(".answer-area");
let submitbtn = document.querySelector(".submit");
let resultContainer = document.querySelector(".result");
let timer = document.querySelector(".timer");
//set setting
let currentIndex = 0;
let rightAnsweres = 0;
let countInterval;
let rightAnswer;
let array = [];
function xmlreqoust(){
    let myreqoust = new XMLHttpRequest();
    myreqoust.onreadystatechange = function(){
        if (this.readyState === 4 && this.status === 200){
            let jsObject = JSON.parse(this.responseText);
            let lenJsObject = jsObject.length;
            createBullets(lenJsObject);
            //add data
            addData(jsObject, lenJsObject);
            // start timer
            countDown(125, lenJsObject);
            // add clicked submit
            submitbtn.onclick = ()=>{
                // start timer
                clearInterval(countInterval);
                countDown(125, lenJsObject);
                currentIndex++;
                // add checked function
                checkedAswer(rightAnswer, lenJsObject);
                // remove old answer
                quizTitle.innerHTML = "";
                answerArea.innerHTML = "";
                addData(jsObject, lenJsObject);
                // add handle bulletes
                handleBulletes();
                // add result
                showResult(lenJsObject);
            }
        }
    }
    myreqoust.open("GET", "Quiz.json", true);
    myreqoust.send();
}
xmlreqoust();
function createBullets(lengthArray){
    countQuestions.innerHTML = lengthArray;
    for(let i = 0; i < lengthArray; i++){
        let span = document.createElement("span");
        bulletes.appendChild(span);
        if (i == 0){
            span.classList.add("active");
        }
    }
}
function addData(objectes, lengthObj){
    if (currentIndex < lengthObj){
        if (array.length === lengthObj){
            array = []
        }
        do {
            randomindex = Math.floor(Math.random() * lengthObj);
        } while (array.includes(randomindex));
        array.push(randomindex);
        rightAnswer = objectes[randomindex].right_answer;;
        //create title
        let titleAnswer = document.createElement("h2");
        let questionText = document.createTextNode(objectes[randomindex].title);
        titleAnswer.appendChild(questionText);
        quizTitle.appendChild(titleAnswer);
        //create answer
        for(let i = 1; i <= 4; i++){
            let mainDiv = document.createElement("div");
            mainDiv.className = "answer";
            // add radio
            let radioInput = document.createElement("input");
            radioInput.type = "radio";
            radioInput.name = "questions";
            radioInput.id = `answer_${i}`;
            radioInput.dataset.answer = objectes[randomindex][`answer_${i}`];
            if (i === 1){
                radioInput.checked = true;
            }
            // add label
            let label = document.createElement("label");
            label.htmlFor = `answer_${i}`;
            let Textlabel = document.createTextNode(objectes[randomindex][`answer_${i}`]);
            label.appendChild(Textlabel);
            mainDiv.appendChild(radioInput);
            mainDiv.appendChild(label);
            // append div in parent div
            answerArea.appendChild(mainDiv);
        }
    }
}
function checkedAswer(rAnswer, count){
    let answers = document.getElementsByName("questions");
    let theChoosenAnswer;
    for (let i = 0; i < answers.length; i++){
        // checked if right answer = choosen answer
        if (answers[i].checked){
            theChoosenAnswer = answers[i].dataset.answer;
        }
    }
    if (rAnswer === theChoosenAnswer){
        rightAnsweres++;
    }
}
function handleBulletes(){
    let allSpans = document.querySelectorAll(".bullets .spans span");
    let arrOfspans = Array.from(allSpans);
    arrOfspans.forEach((span, index)=>{
        if (index === currentIndex){
            span.className = "active";
        }
    })
}
function showResult(count){
    let result;
    if (count === currentIndex){
        quizTitle.remove();
        answerArea.remove();
        submitbtn.remove();
        bulletsContainer.remove();
        if (rightAnsweres > (count / 2) && rightAnsweres < count){
            result = `<span class = "good">good</span>, ${rightAnsweres} from ${count} is good`;
        }else if(rightAnsweres === count){
            result = `<span class = "perfect">perfect</span>, all answers is correct this is perfect`;
        }else{
            result = `<span class = "bad">bad</span>, ${rightAnsweres} from ${count} is bad`;
        }
        resultContainer.innerHTML = result;
        resultContainer.style.padding = "15px";
        resultContainer.style.backgroundColor = "#fff";
        resultContainer.style.marginTop = "15px";
        resultContainer.style.borderRadius = "6px";
    }
}
function countDown(duration, count){
    if (currentIndex < count){
        let min, sec;
        countInterval = setInterval(() => {
        duration--
        if (duration <= 0){
            clearInterval(countInterval);
            submitbtn.click();
        }
        min = parseInt(duration / 60);
        sec = parseInt(duration % 60);
        min = min < 10? `0${min}`:min;
        sec = sec < 10? `0${sec}`:sec;
        timer.innerHTML = `${min} : ${sec}`;
        }, 1000);
    }
}