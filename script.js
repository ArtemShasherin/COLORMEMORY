const colors = ['red', 'green', 'blue', 'yellow']
let sequence = [];
let playerSequence = [];
let level = 0;
let isShowing = false;
let R1 = 0;
let R2 = 0;
let R3 = 0;


const startButton = document.getElementById('start')
const message = document.getElementById('message')
const levelText = document.getElementById('level')
const cells = document.querySelectorAll('.cell')
const MaxLevelFirst = document.getElementById('MaxLevel1')
const MaxLevelSecond = document.getElementById('MaxLevel2')
const MaxLevelThird = document.getElementById('MaxLevel3')

function startGame(){
	level = 0;
	sequence = [];
	playerSequence = [];
	message.textContent = 'Смотри внимательнее';
	nextLevel();
}

function nextLevel(){
	level++;
	levelText.textContent = `Уровень: ${level}`;
	playerSequence = [];
	const nextColor = colors[Math.floor(Math.random() * colors.length)];
	sequence.push(nextColor);
	showSequence();
}

function showSequence(){
	isShowing = true;
	message.textContent = 'Запоминай...'
	let i = 0;
	const intervalId = setInterval(() => {
		const color = sequence[i];
		highlight(color);
		i++;

		if (i >= sequence.length){
			clearInterval(intervalId);
			setTimeout(() => {
				isShowing = false;
				message.textContent = 'Твоя очередь.';
			},500);
		}
	},800);
}
function highlight(color){
	const selector = `.cell.${color}`;
    const cell = document.querySelector(selector);
	cell.classList.add('active');
	setTimeout(() => {
		cell.classList.remove('active');
	},400);
}

cells.forEach(cell => {
	cell.addEventListener('click', () => {
		if(isShowing){
			return;
		}
		const color =  cell.getAttribute('data-color');
		highlight(color);
		playerSequence.push(color);
		checkMove();
	});
});

function checkMove(){
	const currentIndex = playerSequence.length -1;
	if (playerSequence[currentIndex] !== sequence[currentIndex]){
		message.textContent = 'error';
		isShowing = true;
		if (level > R1){
			R3=R2;
			R2=R1;
			R1=level;
		}else if(level > R2){
			R3=R2;
			R2=level;
		}else if(level > R3){
			R3=level;
		}
		MaxLevelFirst.textContent = `I место: ${R1}`;
		MaxLevelSecond.textContent = `II место: ${R2}`;
		MaxLevelThird.textContent = `III место: ${R3}`;
		return;
	}

	if(playerSequence.length < sequence.length){
		return;
	}

	message.textContent = 'Правилльно!';
	isShowing = true;

	setTimeout(() => {
		nextLevel();
	},1000);
}

startButton.addEventListener('click', () => {
	startGame();
})