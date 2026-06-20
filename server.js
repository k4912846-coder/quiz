const express = require("express");
const cors = require("cors");
const questions = require("./questions.json");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Online Quiz API"
  });
});

// Get All Questions
app.get("/questions", (req, res) => {

  const quizQuestions = questions.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options
  }));

  res.json(quizQuestions);

});

// Submit Answer
app.post("/submit", (req, res) => {

  const { id, answer } = req.body;

  const question = questions.find(
    q => q.id === id
  );

  if (!question) {
    return res.status(404).json({
      message: "Question not found"
    });
  }

  const correct =
    question.answer === answer;

  res.json({
    questionId: id,
    yourAnswer: answer,
    correctAnswer: question.answer,
    result: correct
      ? "Correct"
      : "Wrong"
  });

});

// Get Quiz Score
app.post("/score", (req, res) => {

  const answers = req.body.answers;

  let score = 0;

  answers.forEach(item => {

    const question = questions.find(
      q => q.id === item.id
    );

    if (
      question &&
      question.answer === item.answer
    ) {
      score++;
    }

  });

  res.json({
    totalQuestions: questions.length,
    score: score
  });

});

app.listen(5000, () => {
  console.log(
    "Quiz API running on port 5000"
  );
});