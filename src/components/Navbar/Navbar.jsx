import "./Navbar.css";
import logo from "../../assets/images/logo.jpg";
import { NavLink } from "react-router-dom";
import { IoPersonOutline } from "react-icons/io5";
import { CiBellOn } from "react-icons/ci";
import { FaBars } from "react-icons/fa";
import { useContext, useState } from "react";
import { AppContext } from "../../App";
import { IoMdLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {
    const { user, setUser } = useContext(AppContext);

    const [isOpenProfileDropdown, setIsOpenProfileDropdown] = useState(false);

    return (
        <nav className="navbar">
            <div className="section-center nav-center">
                <h1 className="logo">
                    <img src={logo} alt="Epic Taste" />
                </h1>
                <ul className="center-links nav-links">
                    <li>
                        <NavLink to="/">home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">about</NavLink>
                    </li>
                </ul>
                {user ? (
                    <ul className="right-links">
                        <li>
                            <button className="notification-btn">
                                <CiBellOn />
                            </button>
                        </li>
                        <li className="profile-dropdown">
                            <button
                                onClick={(event) =>
                                    setIsOpenProfileDropdown(
                                        !isOpenProfileDropdown
                                    )
                                }
                                to="./profile"
                                className="profile-nav-link"
                            >
                                <IoPersonOutline />
                            </button>
                            {isOpenProfileDropdown ? (
                                <ul>
                                    <li>
                                        <NavLink to="./profile">
                                            <CgProfile />
                                            <span>profile</span>
                                        </NavLink>
                                    </li>
                                    <li className="border"></li>
                                    <li>
                                        <button
                                            onClick={(event) => {
                                                setUser(null);
                                                localStorage.clear();
                                            }}
                                            className="logout"
                                        >
                                            <IoMdLogOut />
                                            <span>log out</span>
                                        </button>
                                    </li>
                                </ul>
                            ) : (
                                ""
                            )}
                        </li>
                    </ul>
                ) : (
                    <ul className="right-links">
                        <li>
                            <NavLink to="/signup" className="btn btn-primary">
                                sign up
                            </NavLink>
                        </li>
                    </ul>
                )}
                <button className="show-sidebar-btn">
                    <FaBars />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
