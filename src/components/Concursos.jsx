import "../Cursos.css"

function Concursos() {
  const cursos = [
    {
      nome: "Área Policial",
      descricao:
        "Preparação para concursos da Polícia Civil, Militar e Federal.",
      img: "https://via.placeholder.com/120",
    },
    {
      nome: "Área Administrativa",
      descricao: "Conteúdo focado em concursos administrativos públicos.",
      img: "https://via.placeholder.com/120",
    },
    {
      nome: "Área Fiscal",
      descricao: "Preparação com foco em legislação, contabilidade e tributos.",
      img: "https://via.placeholder.com/120",
    },
    {
      nome: "Tribunais",
      descricao: "Preparação para concursos do TJ, TRF, TRT e TRE.",
      img: "https://via.placeholder.com/120",
    },
    {
      nome: "Área Bancária",
      descricao: "Estudo e simulados para Banco do Brasil, Caixa e outros.",
      img: "https://via.placeholder.com/120",
    },
    {
      nome: "Militar",
      descricao:
        "Preparação para concursos do Exército, Marinha e Aeronáutica.",
      img: "https://via.placeholder.com/120",
    },
  ];

  return (
    <div>
      <h1>Cursos Disponíveis</h1>

      <div className="cards-container">
        {cursos.map((curso, index) => (
          <div key={index} className="card">
            <img src={curso.img} alt={curso.nome} />
            <h3>{curso.nome}</h3>
            <p>{curso.descricao}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Concursos;
