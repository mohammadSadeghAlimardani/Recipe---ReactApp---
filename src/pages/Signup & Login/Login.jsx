import "./Signup&Login.css";
import { FaChevronLeft } from "react-icons/fa";
import { Navigate, NavLink, useActionData } from "react-router-dom";
import { Form } from "react-router-dom";
import { toast } from "react-toastify";
import { redirect } from "react-router-dom";

import { AppContext } from "../../App";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useContext, useEffect } from "react";

export const action = async ({ request }) => {
    try {
        const formData = await request.formData();
        const userData = Object.fromEntries(formData);
        const email = userData.email;
        const password = userData.password;

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        toast.success("You Logged in successfully");
        return { user: userCredential.user };
    } catch (error) {
        toast.error("Your email or password is incorrect");
        return error;
    }
};

const Login = () => {
    const { setUser } = useContext(AppContext);
    const userData = useActionData();

    useEffect(() => {
        if (userData?.user) {
            setUser(userData.user.toJSON());
            localStorage.setItem("user", JSON.stringify(userData.user));
        }
    }, [userData]);

    if (userData?.user) {
        return <Navigate to="/" />;
    }

    return (
        <div className="login">
            <div className="section-center login-center">
                <header>
                    <NavLink to="/">
                        <FaChevronLeft />
                    </NavLink>
                    <h1>login</h1>
                </header>
                <Form method="POST">
                    <div className="input-row">
                        <input
                            type="email"
                            name="email"
                            placeholder="Your email"
                        />
                    </div>
                    <div className="input-row">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                        />
                    </div>
                    <button className="btn btn-primary login-btn">login</button>
                </Form>
            </div>
        </div>
    );
};

export default Login;
