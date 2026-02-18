import React, { useState } from "react";

// Типи для питання
type QuestionType = "TEXT" | "MULTIPLE_CHOICE" | "CHECKBOX" | "DATE";

interface Question {
  id: string;
  title: string;
  type: QuestionType;
  options?: string[];
}

interface FormData {
  title: string;
  description?: string;
  questions: Question[];
}

const FormBuilder: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    title: "",
    description: "",
    questions: []
  });

  const [newQuestionTitle, setNewQuestionTitle] = useState("");
  const [newQuestionType, setNewQuestionType] = useState<QuestionType>("TEXT");

  const addQuestion = () => {
    if (!newQuestionTitle) return;
    const newQuestion: Question = {
      id: (form.questions.length + 1).toString(),
      title: newQuestionTitle,
      type: newQuestionType,
      options: newQuestionType !== "TEXT" ? [] : undefined
    };
    setForm({ ...form, questions: [...form.questions, newQuestion] });
    setNewQuestionTitle("");
    setNewQuestionType("TEXT");
  };

  const handleSubmitForm = () => {
    console.log("Form submitted:", form);
    alert("Форма збережена! (дані в консолі)");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Створення форми</h1>

      <div>
        <label>
          Назва форми:
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </label>
      </div>

      <div>
        <label>
          Опис:
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
      </div>

      <hr />

      <h2>Додати питання</h2>
      <input
        type="text"
        placeholder="Текст питання"
        value={newQuestionTitle}
        onChange={(e) => setNewQuestionTitle(e.target.value)}
      />
      <select
        value={newQuestionType}
        onChange={(e) => setNewQuestionType(e.target.value as QuestionType)}
      >
        <option value="TEXT">Текст</option>
        <option value="MULTIPLE_CHOICE">Вибір одного</option>
        <option value="CHECKBOX">Вибір декількох</option>
        <option value="DATE">Дата</option>
      </select>
      <button onClick={addQuestion}>Додати питання</button>

      <hr />

      <h2>Список питань</h2>
      <ul>
        {form.questions.map((q) => (
          <li key={q.id}>
            {q.title} ({q.type})
          </li>
        ))}
      </ul>

      <button onClick={handleSubmitForm}>Зберегти форму</button>
    </div>
  );
};

export default FormBuilder;
