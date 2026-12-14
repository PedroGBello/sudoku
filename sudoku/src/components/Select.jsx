function Select({ tableroDificultad, dificultad }) {
  function handleChange(event) {
    const valorSeleccionado = event.target.value;

    tableroDificultad(valorSeleccionado);
  }

  return (
    <select
      className="difficulty-select"
      name="difficulty-select"
      value={dificultad}
      onChange={handleChange}
    >
      <option value="facil">Fácil</option>
      <option value="medio">Medio</option>
      <option value="dificil">Difícil</option>
    </select>
  );
}

export default Select;
