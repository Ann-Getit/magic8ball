let userName = 'Jane';
let userQuestion = 'Am I going to school soon?';


  const canvas = document.getElementById('ball');
  const ctx = canvas.getContext('2d'); 

  // starttekst
drawBall('Ask me');
  

function askEightBall() {
  const input = document.getElementById('questionInput');
  const questionEl = document.getElementById('question');
  const userQuestion = input.value.trim();

// UX-check
  if (!userQuestion.endsWith('?')) {
    questionEl.textContent = 'Ask a proper yes/no question 😉';
    drawBall('Try again');
    return;
  }
 questionEl.textContent = `You asked: ${userQuestion}`;

const randomNumber = Math.floor(Math.random() * 8);
let eightBall ='';

switch(randomNumber) {
    case 0:
        eightBall = 'It is certain';
        break;
    case 1:
        eightBall = 'It is decidedly so';
        break;
    case 2:
        eightBall = 'Reply hazy, try again';
        break;
    case 3:
        eightBall = 'Cannot predict now';
        break;
    case 4:
        eightBall = 'Do not count on it';
        break;
    case 5:
        eightBall = 'My sources say no';
        break;
    case 6:
        eightBall = 'Outlook not so good';
        break;
    case 7:
        eightBall = 'Signs point to yes';
        break;
    
}



  // 👉 HIER toon je het antwoord
  drawBall(eightBall);
}

function setQuestion(text) {
  const input = document.getElementById('questionInput');
  input.value = text;
  askEightBall();
}


function drawBall(text) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);


// zwarte cirkel
  ctx.beginPath();
  ctx.arc(150, 150, 130, 0, Math.PI * 2);
  ctx.fillStyle = 'black';
  ctx.fill();


// witte tekst
  ctx.fillStyle = 'white';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  wrapText(text, 150, 150, 180, 20);
}

// tekst netjes laten breken
function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lines = [];

  for (let word of words) {
    const testLine = line + word + ' ';
    const width = ctx.measureText(testLine).width;


    if (width > maxWidth) {
      lines.push(line);
      line = word + ' ';
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  let startY = y - (lines.length - 1) * lineHeight / 2;
  lines.forEach((l, i) => {
    ctx.fillText(l, x, startY + i * lineHeight);
  });
}