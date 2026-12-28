import './Footer.css'
import { Link } from "react-router-dom"

export default function Footer() {
    return  <footer>
        <span>Made by Amedeo Pasanisi</span>
        <Link to="https://www.linkedin.com/in/amedeopasanisi" target="_blank"><img src="./linkedin.svg" alt="" /></Link>
        <Link to="https://github.com/amedeo-pasanisi" target="_blank"><img src="./github.svg" alt="" /></Link>
    </footer>
}
