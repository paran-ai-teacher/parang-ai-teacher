// ========================================
// 파란 AI 교육연구소
// PARAN AI TEACHER V1.5
// 2028학년도 수능 대비 수학 문제은행
// ========================================

window.MATH_QUESTIONS = (() => {

    const questions = [];

    function add(unit, topic, level, question,
                 answer, hint, explanation) {

        const id = "MATH-" +
            String(questions.length + 1).padStart(3, "0");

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
            explanation: explanation,
            analysis: options.map(v =>
                v === answer
                ? "계산 결과와 일치하는 정답입니다."
                : "계산 결과와 일치하지 않습니다."
            )
        });
    }

    // 1. 대수 - 지수와 로그 (10문항)

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;
        const b = i % 3 + 2;

        add(
            "대수",
            "지수와 로그",
            "기초",
            `log₂(2^${a}) + log₃(3^${b})의 값은?`,
            a + b,
            "logₐ(aⁿ) = n을 이용하세요.",
            `첫 번째 로그의 값은 ${a}, 두 번째 로그의 값은 ${b}입니다. 따라서 정답은 ${a + b}입니다.`
        );
    }

    // 2. 대수 - 지수함수와 로그함수 (10문항)

    for (let i = 1; i <= 10; i++) {

        const a = i % 4 + 2;
        const b = i + 1;

        add(
            "대수",
            "지수함수와 로그함수",
            "중급",
            `2^(x + ${a}) = 2^${a + b}일 때 x의 값은?`,
            b,
            "밑이 같으면 지수를 비교할 수 있습니다.",
            `x + ${a} = ${a + b}이므로 x = ${b}입니다.`
        );
    }

    // 3. 대수 - 삼각함수 (7문항)

    for (let i = 1; i <= 7; i++) {

        const a = i + 2;

        add(
            "대수",
            "삼각함수",
            "기초",
            `${a}sin²θ + ${a}cos²θ의 값은?`,
            a,
            "sin²θ + cos²θ = 1입니다.",
            `${a}(sin²θ + cos²θ) = ${a} × 1 = ${a}입니다.`
        );
    }

    // 4. 대수 - 수열 (8문항)

    for (let i = 1; i <= 8; i++) {

        const a = i + 1;
        const d = i % 4 + 2;
        const n = i + 3;
        const answer = a + (n - 1) * d;

        add(
            "대수",
            "수열",
            "중급",
            `첫째항이 ${a}, 공차가 ${d}인 등차수열의 제${n}항은?`,
            answer,
            "등차수열의 일반항은 aₙ = a₁ + (n-1)d입니다.",
            `${a} + (${n}-1) × ${d} = ${answer}입니다.`
        );
    }

    // 5. 미적분Ⅰ - 함수의 극한과 연속 (10문항)

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;

        add(
            "미적분Ⅰ",
            "함수의 극한과 연속",
            "중급",
            `x가 ${a}에 가까워질 때 (x²-${a * a})/(x-${a})의 극한값은?`,
            2 * a,
            "분자를 인수분해하세요.",
            `(x-${a})(x+${a})로 인수분해한 뒤 약분하면 x+${a}입니다. 따라서 극한값은 ${2 * a}입니다.`
        );
    }

    // 6. 미적분Ⅰ - 미분 (15문항)

    for (let i = 1; i <= 15; i++) {

        const a = i % 5 + 1;
        const b = i + 2;
        const answer = 2 * a + b;

        add(
            "미적분Ⅰ",
            "미분",
            "중급",
            `f(x) = ${a}x² + ${b}x + 1일 때 f′(1)의 값은?`,
            answer,
            "x²을 미분하면 2x입니다.",
            `f′(x) = ${2 * a}x + ${b}입니다. x=1을 대입하면 ${answer}입니다.`
        );
    }

    // 7. 미적분Ⅰ - 적분 (10문항)

    for (let i = 1; i <= 10; i++) {

        const a = i + 1;
        const answer = a * 4;

        add(
            "미적분Ⅰ",
            "적분",
            "중급",
            `함수 f(x) = ${2 * a}x를 0부터 2까지 정적분한 값은?`,
            answer,
            "x의 부정적분은 x²/2 + C입니다.",
            `부정적분은 ${a}x²+C입니다. 따라서 ${a}×4-${a}×0 = ${answer}입니다.`
        );
    }

    // 8. 확률과 통계 - 경우의 수 (10문항)

    for (let i = 1; i <= 10; i++) {

        const n = i + 3;
        const answer = n * (n - 1) / 2;

        add(
            "확률과 통계",
            "경우의 수",
            "중급",
            `${n}명 중 순서와 관계없이 2명을 선택하는 경우의 수는?`,
            answer,
            "조합 nC₂ = n(n-1)/2를 이용하세요.",
            `${n} × ${n - 1} ÷ 2 = ${answer}입니다.`
        );
    }

    // 9. 확률과 통계 - 확률 (10문항)

    for (let i = 1; i <= 10; i++) {

        const n = i + 10;
        const a = i + 2;

        add(
            "확률과 통계",
            "확률",
            "기초",
            `상자에 빨간 공 ${a}개와 파란 공 ${n - a}개가 있다. 공 하나를 무작위로 뽑을 때 빨간 공이 나올 확률을 p라 하면 ${n}p의 값은?`,
            a,
            "확률은 해당 사건의 경우의 수를 전체 경우의 수로 나눈 값입니다.",
            `p = ${a}/${n}이므로 ${n}p = ${a}입니다.`
        );
    }

    // 10. 확률과 통계 - 통계 (10문항)

    for (let i = 1; i <= 10; i++) {

        const a = i + 2;

        add(
            "확률과 통계",
            "통계",
            "기초",
            `자료 ${a}, ${a + 2}, ${a + 4}, ${a + 6}, ${a + 8}의 산술평균은?`,
            a + 4,
            "모든 자료의 합을 자료의 개수로 나누세요.",
            `다섯 자료의 합은 ${5 * (a + 4)}입니다. 이를 5로 나누면 ${a + 4}입니다.`
        );
    }

    return questions;

})();