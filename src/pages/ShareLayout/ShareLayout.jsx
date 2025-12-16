import Navbar from "../../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

const ShareLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
};

export default ShareLayout;
