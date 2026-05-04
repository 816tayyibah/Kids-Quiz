var quizQuestions = [
  {
    id: 1,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    id: 2,
    question: "How many continents are there in the world?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },
  {
    id: 3,
    question: "Which gas do humans need to breathe?",
    options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Helium"],
    answer: "Oxygen"
  },
  {
    id: 4,
    question: "What is the capital of Pakistan?",
    options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
    answer: "Islamabad"
  },
  {
    id: 5,
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Elephant", "Lion", "Bear"],
    answer: "Lion"
  },
  {
    id: 6,
    question: "How many hours are there in a day?",
    options: ["12", "24", "36", "48"],
    answer: "24"
  },
  {
    id: 7,
    question: "Which organ pumps blood in the human body?",
    options: ["Brain", "Lungs", "Heart", "Stomach"],
    answer: "Heart"
  },
  {
    id: 8,
    question: "What is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: "Pacific Ocean"
  },
  {
    id: 9,
    question: "Which festival is known as the festival of lights?",
    options: ["Eid", "Holi", "Diwali", "Christmas"],
    answer: "Diwali"
  },
  {
    id: 10,
    question: "What do plants need to make their food?",
    options: ["Sunlight", "Plastic", "Iron", "Glass"],
    answer: "Sunlight"
  }
];


var questionElement = document.getElementById("questionElement")
var optionElement = document.getElementById("optionElement")
var nextQuesBtn =document.getElementById("nextQuesBtn")
var quizProgress = document.getElementById("quizProgress")
var quizContainer= document.getElementsByClassName("quizContainer")
var reportCardContainer =document.getElementsByClassName("reportCardContainer")
var score = 0

var counter =0

quizProgress.innerHTML = `${counter + 1}/ ${quizQuestions.length}`

function startQuiz(){
   
    var question = quizQuestions[counter].question
    var options = quizQuestions[counter].options
    questionElement.innerHTML=question

   
    optionElement.innerHTML = ""
    for(var i =0 ; i<options.length ; i++){
        var li =`<li onclick="checkAns(this)" >${options[i]}</li>`

        optionElement.innerHTML += li
    }
    

}

function nextQuestion(){
    counter++
    
    if(counter <quizQuestions.length){
        startQuiz()
    }else{
        console.log("quiz khatam")

        quizContainer[0].style.display ="none"
        var correctPara = document.getElementById("correctPara")
        var wrongPara = document.getElementById("wrongPara")
        var perPara = document.getElementById("perPara")

        var total = quizQuestions.length
        var wrong = total - score
        var per = (score / total) * 100

        correctPara.innerHTML = `Correct Answers: ${score}`
        wrongPara.innerHTML = `Incorrect Answers: ${wrong}`
        perPara.innerHTML = `Percentage: ${per}%`

        reportCardContainer[0].style.display="block"
    }
    

    quizProgress.innerHTML = `${counter + 1}/ ${quizQuestions.length}`
    nextQuesBtn.setAttribute("disabled", true)
}

function checkAns(li){
    var correctAns = quizQuestions[counter].answer
    var userAns = li.innerHTML

    var allList = optionElement.getElementsByTagName("li")
    if(userAns===correctAns){
        li.style.background = "green"
        score++
    }else{
         li.style.background = "red"
         
        
         for(var li of allList){
            if(li.innerHTML ===correctAns){
                  li.style.background="green"
                  break
            }
         }
 
    }

    for(var li of allList){
        li.style.pointerEvents ="none"
    }

    nextQuesBtn.disabled = false
}
