import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router";

const ProtectedPage = ({ user }) => {
    // const login = localStorage.getItem("login")
    const navigate = useNavigate()
    useEffect(() => {
        if (!user) {
            navigate("/login");
        }
    }, [user, navigate]);
    // if (!user || user === "") {
    //     <Navigate to="/login" replace />
    // }
    return (
        <Outlet />
    )
}
export default ProtectedPage;