import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/api";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");

  async function registrar(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      await register({ username, email, password, fullName });
      navigate("/login");
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo registrar");
    }
  }

  return (
    <main className="mx-auto mt-12 w-full max-w-sm px-4">
      <h1 className="mb-5 text-2xl font-bold">Registro</h1>

      <form onSubmit={registrar} className="border bg-white p-5">
        {error && <p className="mb-4 bg-red-100 p-2 text-sm text-red-700">{error}</p>}

        <label className="mb-1 block text-sm">Username</label>
        <input required value={username} onChange={(event) => setUsername(event.target.value)} className="mb-3 w-full border px-2 py-2" />

        <label className="mb-1 block text-sm">Email</label>
        <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mb-3 w-full border px-2 py-2" />

        <label className="mb-1 block text-sm">Full name</label>
        <input required value={fullName} onChange={(event) => setFullName(event.target.value)} className="mb-3 w-full border px-2 py-2" />

        <label className="mb-1 block text-sm">Password</label>
        <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mb-4 w-full border px-2 py-2" />

        <button className="w-full bg-blue-600 py-2 text-white">Registrar</button>

        <p className="mt-4 text-sm">
          ¿Ya tienes cuenta? <Link to="/login" className="text-blue-700">Ir al login</Link>
        </p>
      </form>
    </main>
  );
}
