export default function GeneralInfo({ general }) {
  return (
    <section>
      <h2>General Information</h2>

      <p>{general?.name || ""}</p>
      <p>{general?.email || ""}</p>
      <p>{general?.phone || ""}</p>
    </section>
  );
}