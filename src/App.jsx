import { useState } from "react";

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  const [general, setGeneral] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [education, setEducation] = useState({
    school: "",
    degree: ""
  });

  const [experience, setExperience] = useState({
    company: "",
    role: ""
  });

  function handleChange(setter, state) {
    return (e) => {
      const { name, value } = e.target;
      setter({ ...state, [name]: value });
    };
  }

  return (
    <div className="container">
      <h1>CV Application</h1>

      {!submitted ? (
        <>
          <section>
            <h2>General Info</h2>
            <input name="name" placeholder="Name"
              value={general.name}
              onChange={handleChange(setGeneral, general)}
            />
            <input name="email" placeholder="Email"
              value={general.email}
              onChange={handleChange(setGeneral, general)}
            />
            <input name="phone" placeholder="Phone"
              value={general.phone}
              onChange={handleChange(setGeneral, general)}
            />
          </section>

          <section>
            <h2>Education</h2>
            <input name="school" placeholder="School"
              value={education.school}
              onChange={handleChange(setEducation, education)}
            />
            <input name="degree" placeholder="Degree"
              value={education.degree}
              onChange={handleChange(setEducation, education)}
            />
          </section>

          <section>
            <h2>Experience</h2>
            <input name="company" placeholder="Company"
              value={experience.company}
              onChange={handleChange(setExperience, experience)}
            />
            <input name="role" placeholder="Role"
              value={experience.role}
              onChange={handleChange(setExperience, experience)}
            />
          </section>

          <button onClick={() => setSubmitted(true)}>
            Submit CV
          </button>
        </>
      ) : (
        <>
          <section>
            <h2>CV Preview</h2>

            <p><b>Name:</b> {general.name}</p>
            <p><b>Email:</b> {general.email}</p>
            <p><b>Phone:</b> {general.phone}</p>

            <p><b>School:</b> {education.school}</p>
            <p><b>Degree:</b> {education.degree}</p>

            <p><b>Company:</b> {experience.company}</p>
            <p><b>Role:</b> {experience.role}</p>
          </section>

          <button onClick={() => setSubmitted(false)}>
            Edit CV
          </button>
        </>
      )}
    </div>
  );
}