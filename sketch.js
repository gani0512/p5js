let flies = []; // 파리 저장
let increment = 0.01;

let score = 0;
let swatSize = 35;
let gameTime = 20; // 제한 시간
let startTime;

function setup() {
  createCanvas(480, 270);
  textAlign(CENTER, CENTER);
  textSize(20);
  startTime = millis();

  // 파리 초기화
  for (let i = 0; i < 2; i++) {
    flies.push({
      xtime: random(1000),
      ytime: random(2000),
      x: 0,
      y: 0,
      caught: false
    });
  }
}

function draw() {
  background(255);

  // 남은 시간 계산
  let elapsed = (millis() - startTime) / 1000;
  let remaining = max(0, gameTime - elapsed);

  // 파리 업데이트&그리기
  for (let i = 0; i < flies.length; i++) {
    let fly = flies[i];

    if (!fly.caught) {
      // 노이즈로 파리 위치 이동
      fly.x = noise(fly.xtime) * width;
      fly.y = noise(fly.ytime) * height;
      fly.xtime += increment;
      fly.ytime += increment;

      drawFly(fly.x, fly.y); // 파리 모양 그리기
    }
  }

  // 파리채 (마우스 위치)
  noFill();
  stroke(200, 0, 0);
  strokeWeight(2);
  ellipse(mouseX, mouseY, swatSize, swatSize);

  // 글씨
  noStroke();
  fill(0);
  text(`점수: ${score}`, width - 60, 20);
  text(`남은 시간: ${remaining.toFixed(1)}s`, 80, 20);

  // 게임 종료
  if (remaining <= 0) {
    background(240);
    fill(0);
    textSize(25);
    text(`게임 종료!\n최종 점수: ${score}`, width / 2, height / 2);
    noLoop();
  }
}

// 마우스로 클릭하면 파리 맞추기
function mousePressed() {
  for (let i = 0; i < flies.length; i++) {
    let fly = flies[i];
    if (!fly.caught) {
      let d = dist(mouseX, mouseY, fly.x, fly.y);
      if (d < swatSize / 2) {
        score++;
        fly.caught = true;

        // 0.5초 후 파리 재등장
        setTimeout(() => {
          fly.xtime = random(1000);
          fly.ytime = random(2000);
          fly.caught = false;
        }, 500);
      }
    }
  }
}

// 파리 함수
function drawFly(x, y) {
  push();
  translate(x, y);
  noStroke();

  // 날개 
  fill(200, 230, 255, 150); 
  ellipse(-5, -5, 15, 10); // 왼
  ellipse(5, -5, 15, 10);  // 오

  fill(50);
  ellipse(0, 0, 10, 16);   // 몸통

  fill(30);
  ellipse(0, -8, 8, 8);    // 머리

  fill(255, 0, 0);
  ellipse(-3, -9, 3, 3);
  ellipse(3, -9, 3, 3);

  pop();
}
