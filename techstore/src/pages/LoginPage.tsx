import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function ingresar(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      const respuesta = await login(username, password);
      localStorage.setItem("token", respuesta.token);
      navigate("/dashboard");
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo ingresar");
    }
  }

  return (
    <main className="mx-auto mt-24 w-full max-w-sm px-4">
      <h1 className="mb-5 text-2xl font-bold">Login</h1>

      <form onSubmit={ingresar} className="border bg-white p-5">
        {error && <p className="mb-4 bg-red-100 p-2 text-sm text-red-700">{error}</p>}

        <label className="mb-1 block text-sm">Username</label>
        <input
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="mb-4 w-full border px-2 py-2"
        />

        <label className="mb-1 block text-sm">Password</label>
        <input
          required
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mb-4 w-full border px-2 py-2"
        />

        <button className="w-full bg-blue-600 py-2 text-white">Ingresar</button>

        <p className="mt-4 text-sm">
          ¿No tienes cuenta? <Link to="/register" className="text-blue-700">Regístrate</Link>
        </p>
      </form>
    </main>
  );
}
