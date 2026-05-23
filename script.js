const wrapper = document.getElementById("wrapper");
const obj = [{
    id:1,
    image: "rock.png",
    name: "Rock"
},{
    id:2,
    image: "paper.png",
    name: "Paper"
},{
    id:3,
    image: "scissors.png",
    name: "Scissors"
}]
let playerScore = 0;
let computerScore = 0;
const scoreWrapper = document.getElementById("scoreWrapper")
const computerWrapper = document.getElementById("computerWrapper")
function dipslay(){
    obj.map(function(res){
        wrapper.innerHTML += `
            <div class="card">
                <div class="image">
                    <img src="${res.image}" alt="">
                </div>
                <div class="text">
                    <h2>${res.name}</h2>
                    <button onclick="choosing(${res.id})">Click</button>
                </div>
            </div>
        `
    })
}
dipslay()
function choosing(id){
    const findingValue = obj.find(function(res){
        return res.id === id
    })
    console.log(findingValue)
    const computer = Math.floor(Math.random() * obj.length)
    console.log(computer)
    const computerChoice = obj[computer];
    console.log(computerChoice);
    computerWrapper.innerHTML = `
                <h2>Computer Choice: </h2>
                        <div class="card">
                    <div class="image">
                        <img src=${computerChoice.image} alt="">
                    </div>
                    <div class="text">
                        <h2>${computerChoice.name}</h2>
                    </div>
                </div>

    `
    if(computerChoice.name === "Paper" && findingValue.name === "Scissors"){
        playerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name === "Scissors" && findingValue.name === "Rock"){
        playerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name === "Rock" && findingValue.name === "Paper"){
        playerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name === "Paper" && findingValue.name === "Rock"){
        computerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name === "Rock" && findingValue.name === "Scissprs"){
        computerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name === "Scissors" && findingValue.name === "Paper"){
        computerScore += 1;
        score()
        findWinner()
    }else if(computerChoice.name == "Rock" && findingValue.name === "Rock"){
        alert("Draw")
    }else if(computerChoice.name === "Paper" && findingValue.name === "Paper"){
        alert("Draw")
    }else if(computerChoice.name === "Scissors" && findingValue.name === "Scissors"){
        alert("Draw")
    }
}
function score(){
    scoreWrapper.innerHTML = `
                    <h2>Score: </h2>
            <div class="user">
                <h2>User score</h2>
                <h2>Score: ${playerScore}</h2>
            </div>
            <div class="computer">
                <h2>Computer score</h2>
                <h2>Score: ${computerScore}</h2>
            </div>
    `
}
function findWinner(){
    if(playerScore === 5){
        alert("You Won")
    }else if(computerScore === 5){
        alert("Computer Won")
    }
}