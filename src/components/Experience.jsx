export default function Experience({ experience, setExperience }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setExperience(prev => ({
      ...prev,
      [name]: value
    }));
  }

  return (
    <section>
      <h2>Experience</h2>

      <input
        name="company"
        placeholder="Company"
        value={experience.company}
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Role"
        value={experience.role}
        onChange={handleChange}
      />
    </section>
  );
}