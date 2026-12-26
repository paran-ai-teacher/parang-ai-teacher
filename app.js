// ========================================
// 파란 AI 교육연구소
// PARAN AI TEACHER V1.2
// 학습 엔진
// ========================================

const questions = [
    ...(window.KOREAN_QUESTIONS || []),
    ...(window.MATH_QUESTIONS || [])
];

const STORAGE_KEY = "paranStudyV12";

const screen = document.getElementById("screen");

const numbers = ["①", "②", "③", "④", "⑤"];

let records = [];
let storageOK = true;

try {
    records = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(records)) {
        records = [];
    }
} catch (error) {
    records = [];
    storageOK = false;
}

let queue = [];
let position = 0;
let current = null;
let answered = false;

// 학습 기록 저장

function saveRecords() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(records)
        );
    } catch (error) {
        storageOK = false;
    }
}

// 화면 이동

function render(html) {
    screen.innerHTML = html;
    window.scrollTo(0, 0);
}

// 홈 화면

function home() {

    const total = records.length;

    const correct = records.filter(
        r => r.correct
    ).length;

    const rate = total
        ? Math.round(correct / total * 100)
        : 0;

    const learned = new Set(
        records.map(r => r.id)
    ).size;

    const progress = questions.length
        ? Math.round(learned / questions.length * 100)
        : 0;

    render(`
        <div class="card">

            <span class="badge">
                2028학년도 수능 대비
            </span>

            <h2>오늘의 공부</h2>

            <p>나만의 과외 선생님과 함께
            목표를 향해 나아가세요.</p>

            <div class="grid">

                <div class="stat">
                    <strong>${total}</strong>
                    누적 풀이
                </div>

                <div class="stat">
                    <strong>${rate}%</strong>
                    정답률
                </div>

                <div class="stat">
                    <strong>${questions.length}</strong>
                    등록 문제
                </div>

                <div class="stat">
                    <strong>${progress}%</strong>
                    학습 진도
                </div>

            </div>

            <p>전체 학습 진도</p>

            <div class="progress">
                <div class="progress-bar"
                style="width:${progress}%">
                </div>
            </div>

            ${storageOK ? "" :
            "<p>학습 기록 저장이 제한된 환경입니다.</p>"}

        </div>

        <div class="grid">

            <button class="menu" onclick="teacher()">
                <span class="icon">👨‍🏫</span>
                AI 과외 선생님
            </button>

            <button class="menu" onclick="bank()">
                <span class="icon">📚</span>
                수능문제 은행
            </button>

            <button class="menu" onclick="curriculum()">
                <span class="icon">🎓</span>
                정규 커리큘럼
            </button>

            <button class="menu" onclick="startAll()">
                <span class="icon">📝</span>
                종합 문제 연습
            </button>

            <button class="menu" onclick="wrongNote()">
                <span class="icon">📕</span>
                나만의 오답노트
            </button>

            <button class="menu" onclick="stats()">
                <span class="icon">📊</span>
                성적 분석
            </button>

            <button class="menu" onclick="recommend()">
                <span class="icon">🎯</span>
                맞춤형 학습
            </button>

            <button class="menu" onclick="music()">
                <span class="icon">🎵</span>
                음악으로 배우는 공부
            </button>

        </div>
    `);
}

// 문제은행

function bank() {

    const subjects = [...new Set(
        questions.map(q => q.subject)
    )];

    render(`
        <div class="card">

            <h2>수능문제 은행</h2>

            <span class="badge">
                2028학년도 수능 대비
            </span>

            <p>전체 등록 문제: ${questions.length}문항</p>

            <label for="subjectSelect">학습 과목</label>

            <select id="subjectSelect"
            onchange="updateBankFilters()">

                ${subjects.map(s => `
                    <option value="${s}">${s}</option>
                `).join("")}

            </select>

            <p id="subjectCount"></p>

            <label for="unitSelect">학습 영역</label>

            <select id="unitSelect"></select>

            <label for="levelSelect">난이도</label>

            <select id="levelSelect"></select>

            <button class="primary"
            onclick="startFiltered()">
                학습 시작
            </button>

        </div>

        <button onclick="home()">홈으로</button>
    `);

    updateBankFilters();
}

function updateBankFilters() {

    const subject =
        document.getElementById("subjectSelect").value;

    const items = questions.filter(
        q => q.subject === subject
    );

    const units = [...new Set(
        items.map(q => q.unit)
    )];

    const levels = [...new Set(
        items.map(q => q.level)
    )];

    document.getElementById("subjectCount").textContent =
        subject + " 등록 문제: " + items.length + "문항";

    document.getElementById("unitSelect").innerHTML =
        '<option value="전체">전체 영역</option>' +
        units.map(u =>
            `<option value="${u}">${u}</option>`
        ).join("");

    document.getElementById("levelSelect").innerHTML =
        '<option value="전체">전체 난이도</option>' +
        levels.map(l =>
            `<option value="${l}">${l}</option>`
        ).join("");
}

// 조건별 문제 선택

function startFiltered() {

    const subject =
        document.getElementById("subjectSelect").value;

    const unit =
        document.getElementById("unitSelect").value;

    const level =
        document.getElementById("levelSelect").value;

    queue = questions.filter(q =>

        q.subject === subject &&

        (unit === "전체" || q.unit === unit) &&

        (level === "전체" || q.level === level)

    );

    if (!queue.length) {
        alert("해당 조건의 문제가 아직 없습니다.");
        return;
    }

    position = 0;

    showQuestion();
}
// 자동 채점

function grade(selected) {

    if (answered) return;

    answered = true;

    const correct = selected === current.answer;

    current.options.forEach((option, i) => {

        document.getElementById(
            "option" + i
        ).disabled = true;

    });

    document.getElementById(
        "option" + current.answer
    ).classList.add("correct");

    if (!correct) {

        document.getElementById(
            "option" + selected
        ).classList.add("wrong");

    }

    document.getElementById(
        "hintButton"
    ).disabled = true;

    records.push({

        id: current.id,

        subject: current.subject,

        unit: current.unit,

        selected: selected,

        correct: correct,

        date: new Date().toISOString()

    });

    saveRecords();

    document.getElementById("result").innerHTML = `

        <div class="explanation">

            <h2>${correct
                ? "정답입니다!"
                : "다시 한번 생각해 봅시다."}</h2>

            <p>
                나의 답: ${numbers[selected]}
            </p>

            <p>
                정답: ${numbers[current.answer]}
            </p>

            <h3>정답 해설</h3>

            <p>${current.explanation}</p>

            <hr>

            <h3>선택지별 분석</h3>

            ${(current.analysis || []).map((a, i) => `

                <p>
                    <strong>${numbers[i]}</strong>
                    ${a}
                </p>

            `).join("")}

            ${storageOK ? "" :
                "<p>현재 환경에서는 기록이 영구 저장되지 않을 수 있습니다.</p>"}

        </div>

        <button class="primary"
        onclick="nextQuestion()">
            ${position + 1 === queue.length
                ? "학습 결과 보기"
                : "다음 문제"}
        </button>
    `;
}

// 다음 문제

function nextQuestion() {

    if (!answered) return;

    position++;

    showQuestion();
}

// 최근 학습 결과

function latestRecords() {

    const latest = new Map();

    records.forEach(r => {
        latest.set(r.id, r);
    });

    return [...latest.values()];
}

// 오답 문제 목록

function getWrongQuestions() {

    const ids = latestRecords()

        .filter(r => !r.correct)

        .map(r => r.id);

    return questions.filter(
        q => ids.includes(q.id)
    );
}

// 오답노트

function wrongNote() {

    const wrong = getWrongQuestions();

    const latest = latestRecords();

    render(`

        <div class="card">

            <h2>나만의 오답노트</h2>

            <p>복습할 문제: ${wrong.length}문항</p>

            ${wrong.length ? wrong.map(q => {

                const record = latest.find(
                    r => r.id === q.id
                );

                return `

                    <hr>

                    <span class="badge">${q.unit}</span>

                    <h3>${q.topic}</h3>

                    <div class="passage">
                        ${q.passage}
                    </div>

                    <h3>${q.question}</h3>

                    ${q.options.map((o, i) => `
                        <p>${numbers[i]} ${o}</p>
                    `).join("")}

                    <p style="color:#dc2626">

                        나의 답:
                        ${numbers[record.selected]}

                    </p>

                    <p style="color:#15803d">

                        정답:
                        ${numbers[q.answer]}

                    </p>

                    <div class="explanation">
                        ${q.explanation}
                    </div>

                `;

            }).join("") :

                "<p>현재 복습할 오답이 없습니다.</p>"

            }

            ${wrong.length ? `

                <button class="primary"
                onclick="retryWrong()">

                    오답 다시 풀기

                </button>

            ` : ""}

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// 오답 다시 풀기

function retryWrong() {

    queue = getWrongQuestions();

    if (!queue.length) {
        alert("복습할 오답이 없습니다.");
        return;
    }

    position = 0;

    showQuestion();
}

// 영역별 통계

function unitStats() {

    const units = [...new Set(
        questions.map(q => q.unit)
    )];

    return units.map(unit => {

        const items = records.filter(
            r => r.unit === unit
        );

        const correct = items.filter(
            r => r.correct
        ).length;

        return {

            unit: unit,

            total: items.length,

            rate: items.length
                ? Math.round(correct / items.length * 100)
                : 0

        };

    });
}

// 성적 분석

function stats() {

    const total = records.length;

    const correct = records.filter(
        r => r.correct
    ).length;

    const rate = total
        ? Math.round(correct / total * 100)
        : 0;

    render(`

        <div class="card">

            <h2>나의 학습 성적</h2>

            <div class="grid">

                <div class="stat">
                    <strong>${total}</strong>
                    전체 풀이
                </div>

                <div class="stat">
                    <strong>${correct}</strong>
                    정답
                </div>

                <div class="stat">
                    <strong>${total - correct}</strong>
                    오답
                </div>

                <div class="stat">
                    <strong>${rate}%</strong>
                    정답률
                </div>

            </div>

            <hr>

            <h3>영역별 성취도</h3>

            ${unitStats().map(s => `

                <p>
                    ${s.unit} :
                    ${s.total
                        ? s.rate + "%"
                        : "미학습"}
                </p>

                <div class="progress">

                    <div class="progress-bar"
                    style="width:${s.rate}%">

                    </div>

                </div>

            `).join("")}

            <p>
                ※ 누적 연습 정답률이며
                실제 수능 등급은 아닙니다.
            </p>

            <button class="primary"
            onclick="recommend()">
                맞춤형 학습 추천
            </button>

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// 취약 영역 추천

function recommend() {

    const studied = unitStats()

        .filter(s => s.total > 0)

        .sort((a, b) => a.rate - b.rate);

    if (!studied.length) {

        render(`

            <div class="card">

                <h2>맞춤형 학습</h2>

                <p>먼저 문제를 풀어 주세요.
                학습 기록을 바탕으로
                복습 영역을 추천하겠습니다.</p>

                <button class="primary"
                onclick="bank()">
                    문제 풀기
                </button>

            </div>

            <button onclick="home()">홈으로</button>

        `);

        return;
    }

    const weak = studied[0];

    render(`

        <div class="card">

            <h2>파란 선생님의 학습 추천</h2>

            <h3>우선 복습 추천 영역</h3>

            <h2>${weak.unit}</h2>

            <p>현재 정답률: ${weak.rate}%</p>

            <p>풀이 횟수: ${weak.total}회</p>

            <p>해당 영역의 개념을 다시 확인하고
            관련 문제를 반복 학습해 보세요.</p>

            <p>※ 소수의 문제 풀이 기록에 기반한
            기초 추천입니다.</p>

            <button class="primary"
            onclick="studyWeak()">

                추천 영역 공부하기

            </button>

            <button onclick="wrongNote()">

                오답노트 복습

            </button>

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// 추천 영역 학습

function studyWeak() {

    const studied = unitStats()

        .filter(s => s.total > 0)

        .sort((a, b) => a.rate - b.rate);

    if (!studied.length) {
        bank();
        return;
    }

    queue = questions.filter(
        q => q.unit === studied[0].unit
    );

    position = 0;

    showQuestion();
}

// 정규 커리큘럼

function curriculum() {

    render(`

        <div class="card">

            <h2>2028학년도 수능 대비</h2>

            <h3>국어</h3>

            <p>화법과 언어</p>
            <p>독서와 작문</p>
            <p>문학</p>

            <button class="primary"
            onclick="bank()">
                국어 학습 시작
            </button>

            <hr>

            <h3>수학</h3>
            <p>대수 · 미적분Ⅰ · 확률과 통계</p>

            <h3>영어</h3>
            <p>영어Ⅰ · 영어Ⅱ</p>

            <h3>한국사</h3>
            <p>한국사1 · 한국사2</p>

            <h3>통합사회</h3>
            <p>통합사회1 · 통합사회2</p>

            <h3>통합과학</h3>
            <p>통합과학1 · 통합과학2</p>

            <p>현재 버전은 국어 학습 체험판입니다.
            다른 과목은 순차적으로 추가할 예정입니다.</p>

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// AI 과외 선생님 체험

function teacher() {

    render(`

        <div class="card">

            <h2>👨‍🏫 파란 선생님</h2>

            <p>안녕하세요!
            여러분의 학습을 도와주는
            파란 선생님입니다.</p>

            <p>오늘도 한 문제씩
            실력을 키워 봅시다.</p>

            <button onclick="recommend()">

                나에게 맞는 공부 추천

            </button>

            <button onclick="bank()">

                새로운 문제 공부하기

            </button>

            <button onclick="wrongNote()">

                틀린 문제 다시 공부하기

            </button>

            <button onclick="stats()">

                나의 학습 성적 확인

            </button>

            <hr>

            <p>현재는 학습 기록에 기반한
            규칙형 과외 체험판입니다.
            실시간 생성형 AI는 아직 연결되지 않았습니다.</p>

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// 음악 교육

function music() {

    render(`

        <div class="card">

            <h2>🎵 음악으로 배우는 공부</h2>

            <h3>파란 AI 음악연구소</h3>

            <p>영어 단어 암기송</p>

            <p>한국사 연표송</p>

            <p>수학 공식송</p>

            <p>과학 개념송</p>

            <p>수험생 응원송</p>

            <hr>

            <h3>첫 번째 창작곡</h3>

            <h2>아직 꿈이 남아 있다</h2>

            <p>아직 내게 꿈이 남아 있다<br>
            아직 내 가슴은 뛰고 있다<br>
            수없이 넘어지고 눈물 흘려도<br>
            다시 한번 일어서리라</p>

            <p>음원 및 교육 영상은
            이용 권한 확인 후 연결할 예정입니다.</p>

        </div>

        <button onclick="home()">홈으로</button>

    `);
}

// 앱 시작

if (questions.length === 0) {

    render(`

        <div class="card">

            <h2>문제은행 연결 확인</h2>

            <p>국어 문제 파일을 불러오지 못했습니다.</p>

            <p>questions 폴더 안에
            korean.js 파일이 있는지 확인해 주세요.</p>

        </div>

    `);

} else {

    home();

}
// V1.5.1 학습 엔진 복구

function startAll() {
    queue = [...questions];
    position = 0;
    showQuestion();
}

function showQuestion() {

    if (position >= queue.length) {
        finishStudy();
        return;
    }

    current = queue[position];
    answered = false;

    render(`
        <div class="card">

            <span class="badge">
                ${current.subject} · ${current.unit}
            </span>

            <h2>${current.topic}</h2>

            <p>
                문제 ${position + 1} / ${queue.length}
                · ${current.level}
            </p>

            <div class="progress">
                <div class="progress-bar"
                style="width:${position / queue.length * 100}%">
                </div>
            </div>

            <div class="passage"
            style="white-space:pre-wrap;">
                ${current.passage || ""}
            </div>

            <h3>${current.question}</h3>

            ${current.options.map((option, i) => `
                <button
                    id="option${i}"
                    class="option"
                    onclick="grade(${i})"
                >
                    ${numbers[i]} ${option}
                </button>
            `).join("")}

            <button id="hintButton"
            onclick="showHint()">
                💡 힌트 보기
            </button>

            <div id="hintArea"></div>

            <div id="result"></div>

        </div>

        <button onclick="home()">
            홈으로
        </button>
    `);
}

function showHint() {

    if (answered || !current) return;

    document.getElementById("hintArea").innerHTML = `
        <div class="explanation">
            <h3>💡 파란 선생님의 힌트</h3>
            <p>${current.hint || "문제를 다시 읽어 보세요."}</p>
        </div>
    `;
}

function finishStudy() {

    render(`
        <div class="card">

            <h2>🎉 학습 완료</h2>

            <p>${queue.length}문항의 학습을 완료했습니다.</p>

            <p>오늘도 한 걸음 성장했습니다.</p>

            <button class="primary"
            onclick="stats()">
                성적 분석 보기
            </button>

            <button onclick="wrongNote()">
                오답노트 복습
            </button>

            <button onclick="bank()">
                새로운 문제 학습
            </button>

            <button onclick="home()">
                홈으로
            </button>

        </div>
    `);
}
// ========================================
// PARAN AI TEACHER V1.5.2
// 수학 수식 자동 출력 기능
// ========================================

let paranMathTimer;

function renderMath() {

    clearTimeout(paranMathTimer);

    paranMathTimer = setTimeout(async () => {

        try {

            if (!window.MathJax ||
                !window.MathJax.startup ||
                !window.MathJax.typesetPromise) {
                return;
            }

            await window.MathJax.startup.promise;

            mathObserver.disconnect();

            try {

                MathJax.typesetClear([screen]);

                await MathJax.typesetPromise([screen]);

            } finally {

                mathObserver.observe(screen, {
                    childList: true,
                    subtree: true
                });

            }

        } catch (error) {

            console.warn("수식 출력 오류:", error);

        }

    }, 80);
}

const mathObserver = new MutationObserver(renderMath);

mathObserver.observe(screen, {
    childList: true,
    subtree: true
});

window.addEventListener("load", renderMath);

renderMath();