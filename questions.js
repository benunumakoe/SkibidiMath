/* =====================================================================
   SkibidiMath — Expanded Question Bank
   40 questions per grade (Grades 4–7) = 160 total
   ===================================================================== */

const questionBank = {

    /* ============================ GRADE 4 (40) ============================ */
    grade4: [
        { question: "What is 7 × 8?", options: ["54", "56", "64", "72"], answer: "56", hint: "Think of 7 × 8 as 7 × 4 × 2 — double it twice." },
        { question: "What is 144 ÷ 12?", options: ["10", "11", "12", "13"], answer: "12", hint: "Count by 12s: 12, 24, 36… which one hits 144?" },
        { question: "What is 25 + 47?", options: ["62", "70", "72", "82"], answer: "72", hint: "Add the tens first (20 + 40), then the units (5 + 7)." },
        { question: "What is 100 − 38?", options: ["58", "62", "68", "72"], answer: "62", hint: "Count up from 38 to 100 — how far is it?" },
        { question: "Which number is a multiple of 9?", options: ["45", "46", "47", "48"], answer: "45", hint: "A number is a multiple of 9 if its digits add up to a multiple of 9. Try 4 + 5." },
        { question: "What is 6 × 6?", options: ["30", "32", "36", "42"], answer: "36", hint: "Six rows of six — picture a square grid." },
        { question: "What is 3/4 of 20?", options: ["10", "12", "15", "18"], answer: "15", hint: "First find 1/4 of 20 (divide by 4), then multiply by 3." },
        { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: "6", hint: "The prefix 'hex-' means six." },
        { question: "What is 9 × 9?", options: ["72", "81", "90", "99"], answer: "81", hint: "9 × 9 is one less than 9 × 10. What's 9 × 10?" },
        { question: "What is 50 ÷ 5?", options: ["5", "10", "15", "25"], answer: "10", hint: "How many groups of 5 fit into 50?" },
        { question: "What is 36 + 29?", options: ["55", "63", "65", "75"], answer: "65", hint: "36 + 30 = 66, then take away 1." },
        { question: "What is 80 − 45?", options: ["25", "35", "45", "55"], answer: "35", hint: "80 − 40 = 40, then subtract 5 more." },
        { question: "What is 4 × 7?", options: ["21", "24", "28", "32"], answer: "28", hint: "4 × 7 = 4 × 5 + 4 × 2." },
        { question: "What is 12 × 3?", options: ["24", "30", "36", "42"], answer: "36", hint: "10 × 3 = 30, 2 × 3 = 6." },
        { question: "What is 96 ÷ 8?", options: ["10", "11", "12", "13"], answer: "12", hint: "8 × 12 = 96." },
        { question: "Which number is even?", options: ["17", "23", "34", "41"], answer: "34", hint: "Even numbers end in 0, 2, 4, 6, or 8." },
        { question: "What is half of 58?", options: ["24", "28", "29", "32"], answer: "29", hint: "Half of 60 is 30, minus 1." },
        { question: "What is 5 × 9?", options: ["40", "45", "50", "54"], answer: "45", hint: "5 × 9 is half of 10 × 9." },
        { question: "What is 63 ÷ 7?", options: ["7", "8", "9", "10"], answer: "9", hint: "7 × 9 = 63." },
        { question: "What is 15 + 15 + 15?", options: ["30", "40", "45", "50"], answer: "45", hint: "15 × 3 = 45." },
        { question: "What is 72 − 18?", options: ["44", "52", "54", "64"], answer: "54", hint: "72 − 20 = 52, then add 2." },
        { question: "What is 8 × 4?", options: ["24", "28", "32", "36"], answer: "32", hint: "8 × 4 = 8 × 2 × 2." },
        { question: "What is 45 ÷ 5?", options: ["7", "8", "9", "10"], answer: "9", hint: "5 × 9 = 45." },
        { question: "What is 100 ÷ 4?", options: ["20", "25", "30", "40"], answer: "25", hint: "4 × 25 = 100." },
        { question: "What is 18 + 27?", options: ["35", "43", "45", "55"], answer: "45", hint: "18 + 20 = 38, plus 7 = 45." },
        { question: "What is 7 × 6?", options: ["36", "40", "42", "48"], answer: "42", hint: "7 × 6 = 7 × 3 × 2." },
        { question: "What is 84 ÷ 12?", options: ["6", "7", "8", "9"], answer: "7", hint: "12 × 7 = 84." },
        { question: "What is 3 × 11?", options: ["22", "30", "33", "36"], answer: "33", hint: "3 × 10 = 30, plus 3." },
        { question: "What is 56 − 29?", options: ["23", "27", "29", "37"], answer: "27", hint: "56 − 30 = 26, then add 1." },
        { question: "What is 1/2 of 46?", options: ["20", "22", "23", "26"], answer: "23", hint: "Half of 46 is 23." },
        { question: "What is 4 × 15?", options: ["45", "50", "55", "60"], answer: "60", hint: "4 × 10 = 40, 4 × 5 = 20." },
        { question: "What is 90 ÷ 9?", options: ["8", "9", "10", "11"], answer: "10", hint: "9 × 10 = 90." },
        { question: "What is 22 + 38?", options: ["50", "56", "60", "68"], answer: "60", hint: "22 + 38 = 20 + 30 + 2 + 8." },
        { question: "What is 75 − 25?", options: ["40", "45", "50", "55"], answer: "50", hint: "75 − 25 = 50." },
        { question: "How many minutes in 1 hour?", options: ["30", "45", "60", "90"], answer: "60", hint: "1 hour = 60 minutes." },
        { question: "How many days in 2 weeks?", options: ["7", "10", "14", "21"], answer: "14", hint: "1 week = 7 days, so 2 weeks = 14." },
        { question: "What is 6 × 7?", options: ["36", "40", "42", "48"], answer: "42", hint: "6 × 7 = 6 × 5 + 6 × 2." },
        { question: "What is 81 ÷ 9?", options: ["7", "8", "9", "10"], answer: "9", hint: "9 × 9 = 81." },
        { question: "What is 13 + 19?", options: ["22", "30", "32", "42"], answer: "32", hint: "13 + 20 = 33, take away 1." },
        { question: "What is 2 × 2 × 2?", options: ["4", "6", "8", "10"], answer: "8", hint: "2 × 2 = 4, then 4 × 2 = 8." }
    ],

    /* ============================ GRADE 5 (40) ============================ */
    grade5: [
        { question: "What is 12 × 12?", options: ["124", "132", "144", "156"], answer: "144", hint: "12 × 12 = 12 × 10 + 12 × 2." },
        { question: "What is 0.5 + 0.25?", options: ["0.55", "0.70", "0.75", "0.80"], answer: "0.75", hint: "Think of 0.5 as 0.50, then add the hundredths." },
        { question: "What is 3/5 as a decimal?", options: ["0.3", "0.5", "0.6", "0.65"], answer: "0.6", hint: "Divide 3 by 5 — or think of 3/5 as 6/10." },
        { question: "What is the area of a rectangle 6 cm by 4 cm?", options: ["10 cm²", "20 cm²", "24 cm²", "28 cm²"], answer: "24 cm²", hint: "Area of a rectangle = length × width." },
        { question: "What is 2³ (two cubed)?", options: ["6", "8", "9", "12"], answer: "8", hint: "Cubed means multiplied by itself twice: 2 × 2 × 2." },
        { question: "Which fraction is equivalent to 1/2?", options: ["2/3", "3/6", "4/6", "2/5"], answer: "3/6", hint: "Multiply the top and bottom of 1/2 by the same number." },
        { question: "What is 25% of 80?", options: ["15", "20", "25", "30"], answer: "20", hint: "25% is 1/4. What is 80 ÷ 4?" },
        { question: "What is 7.5 − 2.25?", options: ["4.25", "5.25", "5.50", "5.75"], answer: "5.25", hint: "Line up the decimal points and borrow if needed." },
        { question: "How many minutes are in 2.5 hours?", options: ["120", "140", "150", "160"], answer: "150", hint: "1 hour = 60 minutes. Two and a half hours = 2 × 60 + 30." },
        { question: "What is the perimeter of a square with side 7 cm?", options: ["14 cm", "21 cm", "28 cm", "49 cm"], answer: "28 cm", hint: "A square has 4 equal sides. Add them up." },
        { question: "What is 1/4 + 2/4?", options: ["3/8", "3/4", "1/2", "2/4"], answer: "3/4", hint: "Same denominator — just add the numerators." },
        { question: "What is 0.3 + 0.4?", options: ["0.7", "0.07", "0.34", "0.12"], answer: "0.7", hint: "3 tenths + 4 tenths = 7 tenths." },
        { question: "What is 5 × 14?", options: ["60", "65", "70", "75"], answer: "70", hint: "5 × 10 = 50, 5 × 4 = 20." },
        { question: "What is 120 ÷ 10?", options: ["10", "11", "12", "13"], answer: "12", hint: "Move the decimal point one place left." },
        { question: "What is 2/5 + 1/5?", options: ["3/10", "3/5", "2/5", "1/5"], answer: "3/5", hint: "Same denominator: 2 + 1 = 3." },
        { question: "What is 10% of 90?", options: ["8", "9", "10", "11"], answer: "9", hint: "10% means divide by 10." },
        { question: "What is the area of a square with side 5 cm?", options: ["10 cm²", "20 cm²", "25 cm²", "30 cm²"], answer: "25 cm²", hint: "Area = side × side." },
        { question: "What is 4 × 25?", options: ["80", "90", "100", "110"], answer: "100", hint: "4 × 25 = 4 × 100 ÷ 4." },
        { question: "What is 1.2 + 0.8?", options: ["1.10", "2.0", "2.1", "2.2"], answer: "2.0", hint: "12 tenths + 8 tenths = 20 tenths = 2.0." },
        { question: "What is 3/10 as a percentage?", options: ["3%", "10%", "30%", "33%"], answer: "30%", hint: "3/10 = 30/100." },
        { question: "What is 15 × 4?", options: ["45", "50", "60", "65"], answer: "60", hint: "15 × 4 = 10 × 4 + 5 × 4." },
        { question: "What is 60 ÷ 5?", options: ["10", "11", "12", "13"], answer: "12", hint: "5 × 12 = 60." },
        { question: "What is 1/2 + 1/4?", options: ["2/6", "3/4", "1/6", "2/4"], answer: "3/4", hint: "1/2 = 2/4, so 2/4 + 1/4 = 3/4." },
        { question: "What is 0.6 + 0.2?", options: ["0.8", "0.08", "0.62", "0.12"], answer: "0.8", hint: "6 tenths + 2 tenths = 8 tenths." },
        { question: "What is 3 × 3 × 3?", options: ["9", "18", "27", "36"], answer: "27", hint: "3³ = 3 × 3 × 3." },
        { question: "What is 50% of 64?", options: ["16", "24", "32", "42"], answer: "32", hint: "50% means half." },
        { question: "What is 8 × 12?", options: ["86", "96", "106", "112"], answer: "96", hint: "8 × 10 = 80, 8 × 2 = 16." },
        { question: "What is 144 ÷ 12?", options: ["10", "11", "12", "13"], answer: "12", hint: "12 × 12 = 144." },
        { question: "What is 2/3 of 18?", options: ["6", "9", "12", "15"], answer: "12", hint: "1/3 of 18 = 6, so 2/3 = 12." },
        { question: "What is 0.25 as a fraction?", options: ["1/2", "1/3", "1/4", "1/5"], answer: "1/4", hint: "0.25 = 25/100 = 1/4." },
        { question: "What is the perimeter of a rectangle 8 cm by 3 cm?", options: ["11 cm", "16 cm", "22 cm", "24 cm"], answer: "22 cm", hint: "Perimeter = 2 × (length + width)." },
        { question: "What is 9 × 7?", options: ["56", "63", "70", "72"], answer: "63", hint: "9 × 7 = 10 × 7 − 7." },
        { question: "What is 360 ÷ 6?", options: ["50", "60", "70", "80"], answer: "60", hint: "6 × 60 = 360." },
        { question: "What is 4.5 + 2.5?", options: ["6.0", "6.5", "7.0", "7.5"], answer: "7.0", hint: "4.5 + 2.5 = 7.0." },
        { question: "What is 1/5 as a decimal?", options: ["0.2", "0.5", "0.15", "0.25"], answer: "0.2", hint: "1/5 = 2/10 = 0.2." },
        { question: "What is 20% of 150?", options: ["20", "25", "30", "35"], answer: "30", hint: "10% = 15, so 20% = 30." },
        { question: "What is 11 × 11?", options: ["111", "121", "131", "141"], answer: "121", hint: "11 × 11 = 11 × 10 + 11." },
        { question: "What is 72 ÷ 8?", options: ["7", "8", "9", "10"], answer: "9", hint: "8 × 9 = 72." },
        { question: "What is 1/3 + 1/3?", options: ["1/3", "2/3", "2/6", "1/6"], answer: "2/3", hint: "1 + 1 = 2 over 3." },
        { question: "What is 0.9 − 0.4?", options: ["0.4", "0.5", "0.6", "0.13"], answer: "0.5", hint: "9 tenths − 4 tenths = 5 tenths." }
    ],

    /* ============================ GRADE 6 (40) ============================ */
    grade6: [
        { question: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: "30", hint: "10% of 200 = 20, 5% = 10. Add them." },
        { question: "Solve for x: 2x + 6 = 20", options: ["5", "6", "7", "8"], answer: "7", hint: "Subtract 6 from both sides first, then divide by 2." },
        { question: "What is the mean of 4, 8, 10, 14?", options: ["8", "9", "10", "11"], answer: "9", hint: "Mean = sum ÷ count. Sum them, then divide by 4." },
        { question: "What is 3/4 × 8/9?", options: ["2/3", "3/4", "5/9", "8/12"], answer: "2/3", hint: "Multiply tops and bottoms, then simplify (3 cancels with 9)." },
        { question: "What is the area of a triangle with base 10 cm and height 6 cm?", options: ["30 cm²", "45 cm²", "60 cm²", "120 cm²"], answer: "30 cm²", hint: "Area of a triangle = ½ × base × height." },
        { question: "What is 2/5 as a percentage?", options: ["20%", "25%", "40%", "50%"], answer: "40%", hint: "Convert to a fraction out of 100: 2/5 = ?/100." },
        { question: "What is 3² + 4²?", options: ["7", "12", "25", "49"], answer: "25", hint: "Square each number first, then add. 3² = 9, 4² = 16." },
        { question: "If a dozen eggs costs AED 18, how much does 1 egg cost?", options: ["AED 1.00", "AED 1.50", "AED 1.80", "AED 2.00"], answer: "AED 1.50", hint: "A dozen = 12. Divide 18 by 12." },
        { question: "Which is largest?", options: ["0.6", "3/5", "55%", "5/8"], answer: "5/8", hint: "Convert everything to decimals: 0.6, 0.6, 0.55, 0.625." },
        { question: "What is 4! (four factorial)?", options: ["4", "12", "16", "24"], answer: "24", hint: "Factorial means multiply all whole numbers down to 1: 4 × 3 × 2 × 1." },
        { question: "Solve for x: x − 5 = 12", options: ["5", "7", "12", "17"], answer: "17", hint: "Add 5 to both sides." },
        { question: "What is 1/2 ÷ 1/4?", options: ["1/8", "1/2", "2", "4"], answer: "2", hint: "Dividing by a fraction is multiplying by its reciprocal: 1/2 × 4/1." },
        { question: "What is the median of 3, 7, 9, 11, 15?", options: ["7", "9", "10", "11"], answer: "9", hint: "The middle number when ordered." },
        { question: "What is 0.75 as a fraction in simplest form?", options: ["3/4", "7/5", "75/10", "3/5"], answer: "3/4", hint: "0.75 = 75/100; divide top and bottom by 25." },
        { question: "What is 25% of 240?", options: ["40", "50", "60", "70"], answer: "60", hint: "25% = 1/4; 240 ÷ 4." },
        { question: "Simplify: 2(x + 3)", options: ["2x + 3", "2x + 6", "x + 6", "2x + 5"], answer: "2x + 6", hint: "Multiply 2 by both terms inside." },
        { question: "What is the mode of 2, 4, 4, 6, 8?", options: ["2", "4", "6", "8"], answer: "4", hint: "Mode = the number that appears most often." },
        { question: "What is 5/6 − 1/6?", options: ["4/6", "1/6", "5/12", "4/12"], answer: "4/6", hint: "Subtract numerators, keep denominator." },
        { question: "What is 4 × 4 × 4?", options: ["12", "16", "48", "64"], answer: "64", hint: "4³ = 64." },
        { question: "What is 0.2 × 0.3?", options: ["0.06", "0.6", "0.05", "6.0"], answer: "0.06", hint: "2 × 3 = 6, with two decimal places." },
        { question: "Solve for x: 3x = 27", options: ["6", "7", "8", "9"], answer: "9", hint: "Divide both sides by 3." },
        { question: "What is 1/4 + 1/2?", options: ["3/4", "2/6", "1/6", "2/4"], answer: "3/4", hint: "1/2 = 2/4; 1/4 + 2/4 = 3/4." },
        { question: "What is 12 × 5?", options: ["55", "60", "65", "70"], answer: "60", hint: "10 × 5 = 50, 2 × 5 = 10." },
        { question: "What is the range of 5, 9, 12, 20?", options: ["11", "12", "15", "20"], answer: "15", hint: "Range = largest − smallest = 20 − 5." },
        { question: "What is 40% of 50?", options: ["15", "20", "25", "30"], answer: "20", hint: "40% = 0.4; 0.4 × 50 = 20." },
        { question: "What is 3/5 ÷ 3?", options: ["1/5", "3/15", "3/5", "9/5"], answer: "1/5", hint: "Dividing by 3 = multiplying by 1/3: 3/5 × 1/3 = 1/5." },
        { question: "What is 8²?", options: ["16", "32", "64", "80"], answer: "64", hint: "8 × 8 = 64." },
        { question: "What is 2.5 × 4?", options: ["8", "9", "10", "12"], answer: "10", hint: "2.5 × 4 = 10." },
        { question: "Solve for x: x/4 = 6", options: ["10", "18", "24", "30"], answer: "24", hint: "Multiply both sides by 4." },
        { question: "What is 1/3 as a decimal?", options: ["0.3", "0.33...", "0.13", "0.30"], answer: "0.33...", hint: "1 ÷ 3 = 0.333 repeating." },
        { question: "What is the area of a rectangle 9 cm by 5 cm?", options: ["14 cm²", "28 cm²", "45 cm²", "50 cm²"], answer: "45 cm²", hint: "Area = length × width." },
        { question: "What is 60% of 80?", options: ["40", "44", "48", "52"], answer: "48", hint: "0.6 × 80 = 48." },
        { question: "What is 7²?", options: ["14", "42", "49", "56"], answer: "49", hint: "7 × 7 = 49." },
        { question: "What is 5/8 + 3/8?", options: ["1", "8/16", "2/8", "15/8"], answer: "1", hint: "5 + 3 = 8, so 8/8 = 1." },
        { question: "Solve for x: 5x − 10 = 25", options: ["5", "6", "7", "8"], answer: "7", hint: "Add 10 to both sides, then divide by 5." },
        { question: "What is 0.45 as a percentage?", options: ["4.5%", "45%", "450%", "0.45%"], answer: "45%", hint: "Multiply by 100." },
        { question: "What is 9 × 8?", options: ["64", "72", "80", "88"], answer: "72", hint: "9 × 8 = 10 × 8 − 8." },
        { question: "What is 100 ÷ 8?", options: ["10", "12.5", "15", "25"], answer: "12.5", hint: "100 ÷ 8 = 12.5." },
        { question: "What is 3/4 as a percentage?", options: ["34%", "43%", "75%", "80%"], answer: "75%", hint: "3 ÷ 4 = 0.75 = 75%." },
        { question: "What is 15 × 3?", options: ["30", "40", "45", "50"], answer: "45", hint: "15 × 3 = 10 × 3 + 5 × 3." }
    ],

    /* ============================ GRADE 7 (40) ============================ */
    grade7: [
        { question: "Solve for x: 3x − 7 = 14", options: ["5", "6", "7", "8"], answer: "7", hint: "Add 7 to both sides first, then divide by 3." },
        { question: "What is −5 + 8?", options: ["−13", "−3", "3", "13"], answer: "3", hint: "Start at −5 on the number line and move 8 steps to the right." },
        { question: "What is the value of 2⁴?", options: ["8", "12", "16", "24"], answer: "16", hint: "Multiply 2 by itself 4 times: 2 × 2 × 2 × 2." },
        { question: "What is 20% of 350?", options: ["50", "60", "70", "80"], answer: "70", hint: "10% of 350 = 35. Double it for 20%." },
        { question: "Simplify: 3(x + 4) − 2x", options: ["x + 4", "x + 12", "5x + 12", "x − 12"], answer: "x + 12", hint: "Expand 3(x + 4) first, then combine like terms." },
        { question: "What is the slope of the line through (1, 2) and (4, 8)?", options: ["1", "2", "3", "6"], answer: "2", hint: "Slope = (y₂ − y₁) ÷ (x₂ − x₁) = (8 − 2) ÷ (4 − 1)." },
        { question: "What is the square root of 169?", options: ["11", "12", "13", "14"], answer: "13", hint: "What number times itself equals 169? Try 13 × 13." },
        { question: "If 5 pens cost AED 35, how much do 8 pens cost?", options: ["AED 42", "AED 48", "AED 56", "AED 64"], answer: "AED 56", hint: "Find the cost of 1 pen first (35 ÷ 5), then multiply by 8." },
        { question: "What is 0.4 × 0.3?", options: ["0.012", "0.07", "0.12", "1.2"], answer: "0.12", hint: "4 × 3 = 12. Count the decimal places: two total, so move the point two left." },
        { question: "Which expression is equivalent to x² − 9?", options: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)²", "(x + 9)(x − 1)"], answer: "(x − 3)(x + 3)", hint: "This is a difference of squares: a² − b² = (a − b)(a + b)." },
        { question: "Solve for x: 2x + 5 = 17", options: ["4", "5", "6", "7"], answer: "6", hint: "Subtract 5, then divide by 2." },
        { question: "What is −3 × −4?", options: ["−12", "−7", "7", "12"], answer: "12", hint: "Negative × negative = positive." },
        { question: "What is 5³?", options: ["15", "25", "75", "125"], answer: "125", hint: "5 × 5 × 5 = 125." },
        { question: "What is √144?", options: ["10", "11", "12", "14"], answer: "12", hint: "12 × 12 = 144." },
        { question: "Simplify: 4y − 2y + 3", options: ["2y + 3", "6y + 3", "5y", "2y"], answer: "2y + 3", hint: "Combine like terms: 4y − 2y = 2y." },
        { question: "What is 30% of 90?", options: ["18", "24", "27", "30"], answer: "27", hint: "10% = 9, so 30% = 27." },
        { question: "Solve for x: x/3 = 7", options: ["10", "14", "21", "24"], answer: "21", hint: "Multiply both sides by 3." },
        { question: "What is 12 ÷ 0.5?", options: ["6", "12", "24", "30"], answer: "24", hint: "Dividing by 0.5 is the same as multiplying by 2." },
        { question: "What is 2/3 + 1/6?", options: ["3/9", "5/6", "1/2", "3/6"], answer: "5/6", hint: "2/3 = 4/6; 4/6 + 1/6 = 5/6." },
        { question: "What is (−2)³?", options: ["−8", "−6", "6", "8"], answer: "−8", hint: "(−2) × (−2) × (−2) = −8." },
        { question: "What is the value of 3⁰?", options: ["0", "1", "3", "9"], answer: "1", hint: "Any non-zero number to the power 0 is 1." },
        { question: "Solve for x: 4x + 2 = 30", options: ["5", "6", "7", "8"], answer: "7", hint: "Subtract 2, then divide by 4." },
        { question: "What is 7 × −3?", options: ["−21", "−10", "10", "21"], answer: "−21", hint: "Positive × negative = negative." },
        { question: "What is 15% of 60?", options: ["6", "8", "9", "12"], answer: "9", hint: "10% = 6, 5% = 3, total = 9." },
        { question: "Simplify: (x²)(x³)", options: ["x⁵", "x⁶", "2x⁵", "x⁴"], answer: "x⁵", hint: "Add the exponents: 2 + 3 = 5." },
        { question: "What is 100 × 0.02?", options: ["0.2", "2", "20", "200"], answer: "2", hint: "0.02 × 100 = 2." },
        { question: "Solve for x: 2x − 8 = 0", options: ["2", "4", "6", "8"], answer: "4", hint: "Add 8, then divide by 2." },
        { question: "What is the value of 4² + 3²?", options: ["14", "25", "49", "7"], answer: "25", hint: "16 + 9 = 25." },
        { question: "What is 50% of 150?", options: ["25", "50", "75", "100"], answer: "75", hint: "50% is half of 150." },
        { question: "Simplify: 5a + 3a − 2a", options: ["6a", "8a", "10a", "5a"], answer: "6a", hint: "5 + 3 − 2 = 6." },
        { question: "What is −10 + 4?", options: ["−14", "−6", "6", "14"], answer: "−6", hint: "Move 4 steps to the right from −10." },
        { question: "What is 2.5 × 2?", options: ["4", "5", "5.5", "6"], answer: "5", hint: "2.5 × 2 = 5." },
        { question: "What is √81?", options: ["7", "8", "9", "10"], answer: "9", hint: "9 × 9 = 81." },
        { question: "What is 3/4 of 32?", options: ["18", "20", "24", "28"], answer: "24", hint: "1/4 of 32 = 8, so 3/4 = 24." },
        { question: "Solve for x: x + 9 = 2", options: ["−11", "−7", "7", "11"], answer: "−7", hint: "Subtract 9 from both sides." },
        { question: "What is 0.5 × 0.5?", options: ["0.25", "0.1", "0.5", "1.0"], answer: "0.25", hint: "0.5 × 0.5 = 0.25." },
        { question: "What is the value of 10²?", options: ["20", "50", "100", "200"], answer: "100", hint: "10 × 10 = 100." },
        { question: "Simplify: 6m ÷ 2", options: ["3m", "4m", "2m", "12m"], answer: "3m", hint: "6 ÷ 2 = 3." },
        { question: "What is 40% of 250?", options: ["50", "75", "100", "125"], answer: "100", hint: "10% = 25, so 40% = 100." },
        { question: "What is −8 × 0?", options: ["−8", "0", "8", "16"], answer: "0", hint: "Anything multiplied by 0 is 0." }
    ]
};

/* =====================================================================
   CONSISTENCY CHECKER — runs once on load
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
                    console.warn(`[SkibidiMath] ${label}: answer "${q.answer}" does not match any option.`, { options: q.options });
                    problems++;
                }
            }
            if (!q.hint) {
                console.warn(`[SkibidiMath] ${label} is missing a "hint" (falls back to generic).`);
            }
        });
    });

    if (problems === 0) {
        console.log('[SkibidiMath] ✅ Expanded Question bank passed all checks.');
    } else {
        console.warn(`[SkibidiMath] ⚠️ Found ${problems} issue(s) in questionBank.`);
    }
})();
