import { NavLink } from "react-router-dom";
export default function Menu() {
  return <nav>
    <NavLink to="/" end>Início</NavLink>{" | "}
    <NavLink to="/products">Produtos</NavLink>{" | "}
    <NavLink to="/about">Sobre</NavLink>{" | "}
    <NavLink to="/products/new">Novo Produto</NavLink>{" | "}
    <NavLink to="/products/edit">Editar Produto</NavLink> 
    
  </nav>;
}
