
import { Link } from "react-router-dom";

function Notfound() {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Página não encontrada</h1>
      <hr />
      <Link to="/">
      <button>Voltar para Home</button>
      </Link>
    </div>
  );
}

export default Notfound;