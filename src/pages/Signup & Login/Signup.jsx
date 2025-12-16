import "./Signup&Login.css";
import { Form } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import { redirect } from "react-router-dom";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { toast } from "react-toastify";

export const action = async ({ request }) => {
    try {
        const formData = await request.formData();
        const userData = Object.fromEntries(formData);
        const email = userData.email;
        const password = userData.password;
        const repeatedPassword = userData["repeat-password"];
        console.log(email);
        console.log(password);
        console.log(repeatedPassword);

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        toast.success("You signup successfully");
        return redirect("/");
    } catch (error) {
        toast.error("There was an error");
        return error;
    }
};

const Signup = () => {
    return (
        <div className="signup">
            <div className="section-center signup-center">
                <header>
                    <NavLink to="/">
                        <FaChevronLeft />
                    </NavLink>
                    <h1>signup</h1>
                </header>
                <p>Get the most out of your favorite healthy recipes app.</p>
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
                    <div className="input-row">
                        <input
                            type="password"
                            name="repeat-password"
                            placeholder="Repeat password"
                        />
                    </div>
                    <button className="btn btn-success signup-btn">
                        sign up
                    </button>
                </Form>
                <section>
                    if you already have an account, please{" "}
                    <NavLink to="/login">login</NavLink>
                </section>
            </div>
        </div>
    );
};

export default Signup;
