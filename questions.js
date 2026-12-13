/* =====================================================================
   SkibidiMath — Question Bank
   ---------------------------------------------------------------------
   Each question object needs:
     question : string   — the question text shown to the player
     options  : string[] — 4 answer choices (strings, even for numbers)
     answer   : string   — must EXACTLY match one of the options
     hint     : string   — shown when the player taps "Get Hint"

   Tips:
   - Keep `answer` as a string that matches an option character-for-character.
   - `hint` should nudge, not reveal the answer.
   - Options are shuffled by the game, so order here doesn't matter.
   ===================================================================== */

const questionBank = {

    /* ============================ GRADE 4 ============================ */
    grade4: [
        {
            question: "What is 7 × 8?",
            options: ["54", "56", "64", "72"],
            answer: "56",
            hint: "Think of 7 × 8 as 7 × 4 × 2 — double it twice."
        },
        {
            question: "What is 144 ÷ 12?",
            options: ["10", "11", "12", "13"],
            answer: "12",
            hint: "Count by 12s: 12, 24, 36… which one hits 144?"
        },
        {
            question: "What is 25 + 47?",
            options: ["62", "70", "72", "82"],
            answer: "72",
            hint: "Add the tens first (20 + 40), then the units (5 + 7)."
        },
        {
            question: "What is 100 − 38?",
            options: ["58", "62", "68", "72"],
            answer: "62",
            hint: "Count up from 38 to 100 — how far is it?"
        },
        {
            question: "Which number is a multiple of 9?",
            options: ["45", "46", "47", "48"],
            answer: "45",
            hint: "A number is a multiple of 9 if its digits add up to a multiple of 9. Try 4 + 5."
        },
        {
            question: "What is 6 × 6?",
            options: ["30", "32", "36", "42"],
            answer: "36",
            hint: "Six rows of six — picture a square grid."
        },
        {
            question: "What is 3/4 of 20?",
            options: ["10", "12", "15", "18"],
            answer: "15",
            hint: "First find 1/4 of 20 (divide by 4), then multiply by 3."
        },
        {
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            answer: "6",
            hint: "The prefix 'hex-' means six (like a hexagon on a bee's honeycomb)."
        },
        {
            question: "What is 9 × 9?",
            options: ["72", "81", "90", "99"],
            answer: "81",
            hint: "9 × 9 is one less than 9 × 10. What's 9 × 10?"
        },
        {
            question: "What is 50 ÷ 5?",
            options: ["5", "10", "15", "25"],
            answer: "10",
            hint: "How many groups of 5 fit into 50?"
        }
    ],

    /* ============================ GRADE 5 ============================ */
    grade5: [
        {
            question: "What is 12 × 12?",
            options: ["124", "132", "144", "156"],
            answer: "144",
            hint: "12 × 12 = 12 × 10 + 12 × 2."
        },
        {
            question: "What is 0.5 + 0.25?",
            options: ["0.55", "0.70", "0.75", "0.80"],
            answer: "0.75",
            hint: "Think of 0.5 as 0.50, then add the hundredths."
        },
        {
            question: "What is 3/5 as a decimal?",
            options: ["0.3", "0.5", "0.6", "0.65"],
            answer: "0.6",
            hint: "Divide 3 by 5 — or think of 3/5 as 6/10."
        },
        {
            question: "What is the area of a rectangle 6 cm by 4 cm?",
            options: ["10 cm²", "20 cm²", "24 cm²", "28 cm²"],
            answer: "24 cm²",
            hint: "Area of a rectangle = length × width."
        },
        {
            question: "What is 2³ (two cubed)?",
            options: ["6", "8", "9", "12"],
            answer: "8",
            hint: "Cubed means multiplied by itself twice: 2 × 2 × 2."
        },
        {
            question: "Which fraction is equivalent to 1/2?",
            options: ["2/3", "3/6", "4/6", "2/5"],
            answer: "3/6",
            hint: "Multiply the top and bottom of 1/2 by the same number."
        },
        {
            question: "What is 25% of 80?",
            options: ["15", "20", "25", "30"],
            answer: "20",
            hint: "25% is 1/4. What is 80 ÷ 4?"
        },
        {
            question: "What is 7.5 − 2.25?",
            options: ["4.25", "5.25", "5.50", "5.75"],
            answer: "5.25",
            hint: "Line up the decimal points and borrow if needed."
        },
        {
            question: "How many minutes are in 2.5 hours?",
            options: ["120", "140", "150", "160"],
            answer: "150",
            hint: "1 hour = 60 minutes. Two and a half hours = 2 × 60 + 30."
        },
        {
            question: "What is the perimeter of a square with side 7 cm?",
            options: ["14 cm", "21 cm", "28 cm", "49 cm"],
            answer: "28 cm",
            hint: "A square has 4 equal sides. Add them up."
        }
    ],

    /* ============================ GRADE 6 ============================ */
    grade6: [
        {
            question: "What is 15% of 200?",
            options: ["15", "20", "30", "35"],
            answer: "30",
            hint: "10% of 200 = 20, 5% = 10. Add them."
        },
        {
            question: "Solve for x: 2x + 6 = 20",
            options: ["5", "6", "7", "8"],
            answer: "7",
            hint: "Subtract 6 from both sides first, then divide by 2."
        },
        {
            question: "What is the mean of 4, 8, 10, 14?",
            options: ["8", "9", "10", "11"],
            answer: "9",
            hint: "Mean = sum ÷ count. Sum them, then divide by 4."
        },
        {
            question: "What is 3/4 × 8/9?",
            options: ["2/3", "3/4", "5/9", "8/12"],
            answer: "2/3",
            hint: "Multiply tops and bottoms, then simplify (3 cancels with 9)."
        },
        {
            question: "What is the area of a triangle with base 10 cm and height 6 cm?",
            options: ["30 cm²", "45 cm²", "60 cm²", "120 cm²"],
            answer: "30 cm²",
            hint: "Area of a triangle = ½ × base × height."
        },
        {
            question: "What is 2/5 as a percentage?",
            options: ["20%", "25%", "40%", "50%"],
            answer: "40%",
            hint: "Convert to a fraction out of 100: 2/5 = ?/100."
        },
        {
            question: "What is 3² + 4²?",
            options: ["7", "12", "25", "49"],
            answer: "25",
            hint: "Square each number first, then add. 3² = 9, 4² = 16."
        },
        {
            question: "If a dozen eggs costs AED 18, how much does 1 egg cost?",
            options: ["AED 1.00", "AED 1.50", "AED 1.80", "AED 2.00"],
            answer: "AED 1.50",
            hint: "A dozen = 12. Divide 18 by 12."
        },
        {
            question: "Which is largest?",
            options: ["0.6", "3/5", "55%", "5/8"],
            answer: "5/8",
            hint: "Convert everything to decimals: 0.6, 0.6, 0.55, 0.625."
        },
        {
            question: "What is 4! (four factorial)?",
            options: ["4", "12", "16", "24"],
            answer: "24",
            hint: "Factorial means multiply all whole numbers down to 1: 4 × 3 × 2 × 1."
        }
    ],

    /* ============================ GRADE 7 ============================ */
    grade7: [
        {
            question: "Solve for x: 3x − 7 = 14",
            options: ["5", "6", "7", "8"],
            answer: "7",
            hint: "Add 7 to both sides first, then divide by 3."
        },
        {
            question: "What is −5 + 8?",
            options: ["−13", "−3", "3", "13"],
            answer: "3",
            hint: "Start at −5 on the number line and move 8 steps to the right."
        },
        {
            question: "What is the value of 2⁴?",
            options: ["8", "12", "16", "24"],
            answer: "16",
            hint: "Multiply 2 by itself 4 times: 2 × 2 × 2 × 2."
        },
        {
            question: "What is 20% of 350?",
            options: ["50", "60", "70", "80"],
            answer: "70",
            hint: "10% of 350 = 35. Double it for 20%."
        },
        {
            question: "Simplify: 3(x + 4) − 2x",
            options: ["x + 4", "x + 12", "5x + 12", "x − 12"],
            answer: "x + 12",
            hint: "Expand 3(x + 4) first, then combine like terms."
        },
        {
            question: "What is the slope of the line through (1, 2) and (4, 8)?",
            options: ["1", "2", "3", "6"],
            answer: "2",
            hint: "Slope = (y₂ − y₁) ÷ (x₂ − x₁) = (8 − 2) ÷ (4 − 1)."
        },
        {
            question: "What is the square root of 169?",
            options: ["11", "12", "13", "14"],
            answer: "13",
            hint: "What number times itself equals 169? Try 13 × 13."
        },
        {
            question: "If 5 pens cost AED 35, how much do 8 pens cost?",
            options: ["AED 42", "AED 48", "AED 56", "AED 64"],
            answer: "AED 56",
            hint: "Find the cost of 1 pen first (35 ÷ 5), then multiply by 8."
        },
        {
            question: "What is 0.4 × 0.3?",
            options: ["0.012", "0.07", "0.12", "1.2"],
            answer: "0.12",
            hint: "4 × 3 = 12. Count the decimal places: two total, so move the point two left."
        },
        {
            question: "Which expression is equivalent to x² − 9?",
            options: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)²", "(x + 9)(x − 1)"],
            answer: "(x − 3)(x + 3)",
            hint: "This is a difference of squares: a² − b² = (a − b)(a + b)."
        }
    ]
};

/* =====================================================================
   CONSISTENCY CHECKER
   ---------------------------------------------------------------------
   Runs once on load. Logs a warning for any question whose `answer`
   doesn't match one of its `options`, or whose `hint` is missing.
   Open the browser console to see results — silence means all good.
   ===================================================================== */
(function validateQuestionBank() {
    if (typeof questionBank === 'undefined') return;

    let problems = 0;

    Object.entries(questionBank).forEach(([gradeName, questions]) => {
        if (!Array.isArray(questions)) {
            console.warn(`[SkibidiMath] ${gradeName} is not an array.`);
            problems++;
            return;
        }

        questions.forEach((q, i) => {
            const label = `${gradeName}[${i}]`;

            if (!q.question) {
                console.warn(`[SkibidiMath] ${label} is missing a "question" field.`);
                problems++;
            }
            if (!Array.isArray(q.options) || q.options.length < 2) {
                console.warn(`[SkibidiMath] ${label} needs at least 2 options.`);
                problems++;
            }
            if (q.answer === undefined || q.answer === null) {
                console.warn(`[SkibidiMath] ${label} is missing an "answer".`);
                problems++;
            } else if (Array.isArray(q.options)) {
                const match = q.options.some(
                    opt => String(opt).trim() === String(q.answer).trim()
                );
                if (!match) {
                    console.warn(
                        `[SkibidiMath] ${label}: answer "${q.answer}" does not match any option.`,
                        { options: q.options }
                    );
                    problems++;
                }
            }
            if (!q.hint) {
                console.warn(`[SkibidiMath] ${label} is missing a "hint" (falls back to generic).`);
                // Not counted as a hard problem — just a nudge.
            }
        });
    });

    if (problems === 0) {
        console.log('[SkibidiMath] ✅ Question bank passed all checks.');
    } else {
        console.warn(`[SkibidiMath] ⚠️ Found ${problems} issue(s) in questionBank.`);
    }
})();
