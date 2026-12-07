export function Lista({ tituloLista, itens }) {
  return (
    <section className="lista-container">
      <h3>{tituloLista}</h3>
      <ul>
        {itens.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </section>
  );
}