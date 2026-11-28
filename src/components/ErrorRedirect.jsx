import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ErrorRedirect({ location = "/" }) {
  const navigate = useNavigate();

  useEffect(() => {
    alert("Something went wrong");
    navigate(location, { replace: true });
  }, [location, navigate]);

  return null;
}

export default ErrorRedirect;
