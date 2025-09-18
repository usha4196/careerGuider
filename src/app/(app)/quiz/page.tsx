'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Award, CheckCircle, XCircle } from 'lucide-react';

const quizQuestions = [
  {
    question: "What does the 'git clone' command do?",
    options: [
      'Creates a new branch',
      'Copies a remote repository to your local machine',
      'Commits changes to the repository',
      'Merges two branches',
    ],
    answer: 'Copies a remote repository to your local machine',
  },
  {
    question: 'In Python, which keyword is used to define a function?',
    options: ['func', 'define', 'def', 'function'],
    answer: 'def',
  },
  {
    question: "What is the primary purpose of CSS in web development?",
    options: [
      "To structure the content of a web page",
      "To style the visual presentation of a web page",
      "To handle server-side logic",
      "To manage database interactions",
    ],
    answer: "To style the visual presentation of a web page",
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Number", "Boolean", "ArrayList"],
    answer: "ArrayList",
  },
    {
    question: "What is the full form of SQL?",
    options: ["Structured Query Language", "Simple Query Language", "Standard Query List", "Stylish Question Language"],
    answer: "Structured Query Language",
    },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const progress = (currentQuestion / quizQuestions.length) * 100;

  const handleNext = () => {
    if (selectedOption === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
    setShowFeedback(false);
    setSelectedOption(null);
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleCheckAnswer = () => {
    if(selectedOption) {
        setShowFeedback(true);
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
    setShowFeedback(false);
  };

  if (isFinished) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <Card className="w-full max-w-md">
                <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
                  <Award className="h-12 w-12 text-primary"/>
                </div>
                <CardTitle className="text-2xl">Quiz Completed!</CardTitle>
                <CardDescription>
                    You scored {score} out of {quizQuestions.length}.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <p className="mb-6">{score > 3 ? "Great job! Keep up the excellent work." : "Good effort! Keep practicing to improve."}</p>
                <Button onClick={handleRestart}>Try Again</Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Skills Quiz</h1>
        <p className="text-muted-foreground">Test your knowledge and sharpen your skills.</p>
      </div>

      <Card>
        <CardHeader>
          <Progress value={progress} className="mb-4" />
          <CardTitle>Question {currentQuestion + 1}/{quizQuestions.length}</CardTitle>
          <CardDescription className="text-lg pt-2">{quizQuestions[currentQuestion].question}</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedOption || ''}
            onValueChange={setSelectedOption}
            className="space-y-4"
            disabled={showFeedback}
          >
            {quizQuestions[currentQuestion].options.map((option, index) => {
              const isCorrect = option === quizQuestions[currentQuestion].answer;
              const isSelected = selectedOption === option;
              return (
                <Label
                  key={index}
                  className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    showFeedback && isCorrect ? 'border-green-500 bg-green-500/10' : ''
                  } ${
                    showFeedback && isSelected && !isCorrect ? 'border-red-500 bg-red-500/10' : ''
                  } hover:bg-muted/50`}
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <span>{option}</span>
                  {showFeedback && isSelected && isCorrect && <CheckCircle className="ml-auto text-green-500"/>}
                  {showFeedback && isSelected && !isCorrect && <XCircle className="ml-auto text-red-500"/>}
                </Label>
              );
            })}
          </RadioGroup>
          <div className="mt-6 flex justify-end">
            {showFeedback ? (
                <Button onClick={handleNext}>Next Question</Button>
            ) : (
                <Button onClick={handleCheckAnswer} disabled={!selectedOption}>Check Answer</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
