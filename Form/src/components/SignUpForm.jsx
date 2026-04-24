import { useEffect, useState } from "react";
import { getSignups, createSignup } from "../api/signups";
import "../styles/form.css";

const initialFields = {
  name: "",
  email: "",
  phone: "",
  category: "",
};

const categories = ["Morehouse College", "Clark Atlanta University", "Spelman College"];

export default function SignUpForm() {
  const [fields, setFields] = useState(initialFields);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState("READY");
  const [signups, setSignups] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");

  useEffect(() => {
    getSignups().then(setSignups).catch(console.error);
  }, []);

  function validateField(name, value) {
    switch (name) {
      case "name":
        return value.trim() ? "" : "Name required";
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "Invalid email";
      case "phone":
        return value.replace(/\D/g, "").length === 10
          ? ""
          : "10-digit phone required";
      case "category":
        return value ? "" : "Category required";
      default:
        return "";
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  function isFormValid() {
    return (
      fields.name &&
      fields.email &&
      fields.phone &&
      fields.category &&
      Object.values(fieldErrors).every((e) => !e)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid()) return;

    setSaveStatus("SAVING");

    try {
      const saved = await createSignup(fields);
      setSignups((prev) => [...prev, saved]);
      setFields(initialFields);
      setFieldErrors({});
      setSaveStatus("SUCCESS");
      setTimeout(() => setSaveStatus("READY"), 1500);
    } catch (err) {
      console.error(err);
      setSaveStatus("ERROR");
    }
  }

  const filtered = filterCategory
    ? signups.filter((s) => s.category === filterCategory)
    : signups;

  return (
    <div className="form-container">
      <h1>Sign Up</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={fields.name} onChange={handleChange} />
          {fieldErrors.name && <p className="error">{fieldErrors.name}</p>}
        </label>

        <label>
          Email
          <input name="email" value={fields.email} onChange={handleChange} />
          {fieldErrors.email && <p className="error">{fieldErrors.email}</p>}
        </label>

        <label>
          Phone
          <input name="phone" value={fields.phone} onChange={handleChange} />
          {fieldErrors.phone && <p className="error">{fieldErrors.phone}</p>}
        </label>

        <label>
          Category
          <select
            name="category"
            value={fields.category}
            onChange={handleChange}
          >
            <option value="">Select one</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {fieldErrors.category && (
            <p className="error">{fieldErrors.category}</p>
          )}
        </label>

        <button disabled={!isFormValid() || saveStatus === "SAVING"}>
          {saveStatus === "SAVING" ? "Saving..." : "Submit"}
        </button>

        {saveStatus === "ERROR" && (
          <p className="error">Error saving. Try again.</p>
        )}
        {saveStatus === "SUCCESS" && (
          <p className="success">Saved successfully!</p>
        )}
      </form>

      <hr />

      <h2>Filter by Category</h2>
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="">All</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <h2>Signups</h2>
      <ul>
        {filtered.map((s) => (
          <li key={s.id}>
            {s.name} — {s.email} — {s.phone} — {s.category}
          </li>
        ))}
      </ul>
    </div>
  );
}
