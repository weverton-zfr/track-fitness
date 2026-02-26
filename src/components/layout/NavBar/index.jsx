import { Link } from "react-router-dom"
import styles from "./NavBar.module.css"

const NavBar = () => {
    return(
        <nav className={styles.Nav}>
            <ul>
                <Link to='/'><li>Home</li></Link>
                <Link to='/achivements'><li>Achivements</li></Link>
                <Link to='/statistics'><li>Statistics</li></Link>
                <Link to='/settings'><li>Settings</li></Link>
            </ul>
        </nav>
    )
}

export default NavBar