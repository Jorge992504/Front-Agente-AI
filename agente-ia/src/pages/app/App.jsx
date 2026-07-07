import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token !== null) {
      navigate("/chat");
    } else {
      navigate("/login");
    }
  }, []);

  return <></>;
}
