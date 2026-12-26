// ========================================
// 파란 AI 교육연구소
// PARAN AI TEACHER V1.5.2
// 수학 문제은행 100문항
// 수식 표현 및 단계별 해설 개선
// ========================================

window.MATH_QUESTIONS = (() => {

    const questions = [];

    const tex = s => "\\(" + s + "\\)";

    function add(unit, topic, level, question,
                 answer, hint, steps) {

        const id = "MATH-" +
            String(questions.length + 1)
            .padStart(3, "0");

        const values = [
            answer,
            answer + 1,
            answer - 1,
            answer + 2,
            answer - 2
        ];

        const shift = questions.length % 5;

        const options = values.slice(shift)
            .concat(values.slice(0, shift));

        questions.push({

            id: id,
            subject: "수학",
            unit: unit,
            topic: topic,
            level: level,
            passage: "다음 물음에 답하시오.",
            question: question,
            options: options.map(String),
            answer: options.indexOf(answer),
            hint: hint,

            explanation: steps.map((s, i) =>
                `<strong>${i + 1}단계</strong><br>
                ${s}<br><br>`
            ).join("") +
            `<strong>최종 정답: ${answer}</strong>`,

            analysis: options.map(v => {

                if (v === answer) {
                    return `정답입니다. ${steps[steps.length - 1]}`;
                }

                const diff = v - answer;

                return `정답보다 ${Math.abs(diff)}만큼
                ${diff > 0 ? "큽니다" : "작습니다"}.
                ${hint}
                단계별 풀이를 확인하세요.`;

            })

        });
    }

    // 1. 지수와 로그 — 10문항

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;
        const b = i % 3 + 2;

        add(
            "대수",
            "지수와 로그",
            "기초",

            tex(`\\log_2(2^{${a}})
            +\\log_3(3^{${b}})`) + "의 값은?",

            a + b,

            "로그의 기본 성질 " +
            tex("\\log_a(a^n)=n") +
            "을 이용하세요.",

            [
                "로그의 기본 성질을 확인합니다. " +
                tex("\\log_a(a^n)=n"),

                "첫 번째 로그를 계산합니다. " +
                tex(`\\log_2(2^{${a}})=${a}`),

                "두 번째 로그를 계산합니다. " +
                tex(`\\log_3(3^{${b}})=${b}`),

                tex(`${a}+${b}=${a+b}`)
            ]
        );
    }

    // 2. 지수함수와 로그함수 — 10문항

    for (let i = 1; i <= 10; i++) {

        const a = i % 4 + 2;
        const b = i + 1;

        add(
            "대수",
            "지수함수와 로그함수",
            "중급",

            tex(`2^{x+${a}}=2^{${a+b}}`) +
            "일 때 x의 값은?",

            b,

            "양변의 밑이 2로 같으므로 지수를 비교하세요.",

            [
                "지수함수의 일대일 대응 성질을 이용합니다.",

                tex(`x+${a}=${a+b}`),

                "양변에서 " + a + "를 뺍니다.",

                tex(`x=${a+b}-${a}=${b}`)
            ]
        );
    }

    // 3. 삼각함수 — 7문항

    for (let i = 1; i <= 7; i++) {

        const a = i + 2;

        add(
            "대수",
            "삼각함수",
            "기초",

            tex(`${a}\\sin^2\\theta+
            ${a}\\cos^2\\theta`) + "의 값은?",

            a,

            tex("\\sin^2\\theta+\\cos^2\\theta=1") +
            "을 이용하세요.",

            [
                "삼각함수의 기본 관계를 확인합니다. " +
                tex("\\sin^2\\theta+\\cos^2\\theta=1"),

                "공통인수를 묶습니다. " +
                tex(`${a}(\\sin^2\\theta+
                \\cos^2\\theta)`),

                tex(`${a}\\times1=${a}`)
            ]
        );
    }

    // 4. 수열 — 8문항

    for (let i = 1; i <= 8; i++) {

        const a = i + 1;
        const d = i % 4 + 2;
        const n = i + 3;
        const answer = a + (n - 1) * d;

        add(
            "대수",
            "수열",
            "중급",

            `첫째항이 ${a}, 공차가 ${d}인
            등차수열의 제${n}항은?`,

            answer,

            "등차수열의 일반항 " +
            tex("a_n=a_1+(n-1)d") +
            "을 이용하세요.",

            [
                "등차수열의 일반항을 확인합니다. " +
                tex("a_n=a_1+(n-1)d"),

                "주어진 값을 대입합니다. " +
                tex(`a_{${n}}=${a}+(${n}-1)
                \\times${d}`),

                tex(`${a}+${(n-1)*d}=${answer}`)
            ]
        );
    }

    // 5. 함수의 극한과 연속 — 10문항

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;

        add(
            "미적분Ⅰ",
            "함수의 극한과 연속",
            "중급",

            tex(`\\lim_{x\\to${a}}
            \\frac{x^2-${a*a}}{x-${a}}`) +
            "의 값은?",

            2 * a,

            "분자를 인수분해한 뒤 공통인수를 약분하세요.",

            [
                "분자를 인수분해합니다. " +
                tex(`x^2-${a*a}=(x-${a})(x+${a})`),

                tex(`\\frac{(x-${a})(x+${a})}
                {x-${a}}=x+${a}`) +
                " (단, x는 " + a + "와 다릅니다.)",

                tex(`\\lim_{x\\to${a}}
                (x+${a})=${2*a}`)
            ]
        );
    }

    // 6. 미분 — 15문항

    for (let i = 1; i <= 15; i++) {

        const a = i % 5 + 1;
        const b = i + 2;
        const answer = 2 * a + b;

        add(
            "미적분Ⅰ",
            "미분",
            "중급",

            tex(`f(x)=${a}x^2+${b}x+1`) +
            "일 때 " + tex("f'(1)") + "의 값은?",

            answer,

            "거듭제곱의 미분 공식 " +
            tex("(x^n)'=nx^{n-1}") +
            "을 이용하세요.",

            [
                "각 항을 미분합니다.",

                tex(`f'(x)=${2*a}x+${b}`),

                "x=1을 대입합니다.",

                tex(`f'(1)=${2*a}+${b}=${answer}`)
            ]
        );
    }

    // 7. 적분 — 10문항

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;
        const answer = a * 4;

        add(
            "미적분Ⅰ",
            "적분",
            "중급",

            tex(`\\int_0^2 ${2*a}x\\,dx`) +
            "의 값은?",

            answer,

            "적분 공식 " +
            tex("\\int x\\,dx=\\frac{x^2}{2}+C") +
            "를 이용하세요.",

            [
                "부정적분을 구합니다. " +
                tex(`\\int ${2*a}x\\,dx=${a}x^2+C`),

                "적분 구간의 양 끝 값을 대입합니다. " +
                tex(`\\left[${a}x^2\\right]_0^2`),

                tex(`${a}\\times2^2-
                ${a}\\times0^2=${answer}`)
            ]
        );
    }

    // 8. 경우의 수 — 10문항

    for (let i = 1; i <= 10; i++) {

        const n = i + 3;
        const answer = n * (n - 1) / 2;

        add(
            "확률과 통계",
            "경우의 수",
            "중급",

            `${n}명 중 순서와 관계없이
            2명을 선택하는 경우의 수는?`,

            answer,

            "순서가 중요하지 않으므로 조합을 이용합니다.",

            [
                "조합의 공식을 확인합니다. " +
                tex("\\binom{n}{2}=\\frac{n(n-1)}{2}"),

                "주어진 인원수를 대입합니다. " +
                tex(`\\binom{${n}}{2}
                =\\frac{${n}\\times${n-1}}{2}`),

                tex(`${n*(n-1)}\\div2=${answer}`)
            ]
        );
    }

    // 9. 확률 — 10문항

    for (let i = 1; i <= 10; i++) {

        const n = i + 10;
        const a = i + 2;

        add(
            "확률과 통계",
            "확률",
            "기초",

            `상자에 빨간 공 ${a}개와
            파란 공 ${n-a}개가 있다.
            공 하나를 무작위로 뽑을 때
            빨간 공이 나올 확률을 p라 하면 ` +
            tex(`${n}p`) + "의 값은?",

            a,

            "원하는 사건의 경우의 수를 전체 경우의 수로 나누세요."
            .replace(/\s+/g, " "),

            [
                `전체 공의 개수는 ${n}개입니다.`,

                `빨간 공의 개수는 ${a}개입니다.`,

                tex(`p=\\frac{${a}}{${n}}`),

                tex(`${n}p=${n}\\times
                \\frac{${a}}{${n}}=${a}`)
            ]
        );
    }

    // 10. 통계 — 10문항

    for (let i = 1; i <= 10; i++) {

        const a = i + 2;

        add(
            "확률과 통계",
            "통계",
            "기초",

            `자료 ${a}, ${a+2}, ${a+4},
            ${a+6}, ${a+8}의 산술평균은?`,

            a + 4,

            "자료의 합을 자료의 개수로 나누세요.",

            [
                "산술평균의 공식을 확인합니다. " +
                tex("\\bar{x}=\\frac{\\sum x_i}{n}"),

                `다섯 자료의 합은 ${5*(a+4)}입니다.`,

                tex(`\\bar{x}=
                \\frac{${5*(a+4)}}{5}=${a+4}`)
            ]
        );
    }

    return questions;

})();