import React, { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getAccounts } from "../config/api";

function Login() {
  const [account, setAccount] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const response = await getAccounts();
      setAccount(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogin = () => {
    setErrorMessage("");

    const user = account.find(
      (acc) => acc.email === email && acc.password === password
    );

    if (user) {
      if (user.status.toLowerCase() === "inactive") {
        setErrorMessage("Tài khoản đã bị khóa");
        return;
      }

      localStorage.setItem("user", JSON.stringify({ email: user.email, role: user.role }));

      navigate("/subjects");
    }
  };

  return (
    <div>
      <Card style={{ width: "500px", marginLeft: "400px", marginTop: "50px", paddingBottom: "20px" }}>
        <strong className="text-center" style={{ marginTop: "15px" }}>Sign In</strong>

        {errorMessage && (
          <p style={{ color: "red", textAlign: "center", marginTop: "10px", marginBottom: "0" }}>
            {errorMessage}
          </p>
        )}

        <Card.Text>
          <input
            style={{ width: "350px", marginTop: "20px", marginLeft: "100px" }}
            type="text"
            placeholder="Email of student or lecture"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Card.Text>

        <Card.Text>
          <input
            style={{ width: "350px", marginTop: "7px", marginLeft: "100px" }}
            type="password"
            placeholder="Displayed as dots"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Card.Text>

        <Button
          style={{ width: "350px", marginTop: "7px", marginLeft: "100px" }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Card>
    </div>
  );
}

export default Login;