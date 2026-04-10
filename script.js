function play(userChoice) {
    const choices = ['rock', 'scissors', 'paper'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user").innerText = "내 선택: " + translate(userChoice);
    document.getElementById("computer").innerText = "컴퓨터: " + translate(computerChoice);

    let result = "";

    if (userChoice === computerChoice) {
        result = "무승부 😐";
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'scissors' && computerChoice === 'paper') ||
        (userChoice === 'paper' && computerChoice === 'rock')
    ) {
        result = "승리 🎉";
    } else {
        result = "패배 😢";
    }

    document.getElementById("winner").innerText = result;
}

function translate(choice) {
    if (choice === 'rock') return "바위 ✊";
    if (choice === 'scissors') return "가위 ✌️";
    if (choice === 'paper') return "보 ✋";
}