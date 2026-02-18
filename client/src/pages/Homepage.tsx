import React from "react";
import { Link } from "react-router-dom";

const Homepage = () => {
  // Тимчасові "mock" форми
  const forms = [
    { id: "1", title: "Тестова форма 1" },
    { id: "2", title: "Тестова форма 2" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Список форм</h1>

      <Link to="/forms/new">
        <button>Створити нову форму</button>
      </Link>

      <ul>
        {forms.map((form) => (
          <li key={form.id}>
            {form.title} — <Link to={`/forms/${form.id}/fill`}>Заповнити</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Homepage;
