import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createProduct, getProduct, updateProduct } from "../services/api";
import type { ProductForm } from "../types";

const inicial: ProductForm = {
  name: "",
  description: "",
  category: "Laptops",
  price: 0,
  stock: 0,
  imageUrl: "",
};

export default function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<ProductForm>(inicial);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    async function cargarProducto() {
      try {
        const producto = await getProduct(id as string);
        setForm({
          name: producto.name,
          description: producto.description,
          category: producto.category,
          price: producto.price,
          stock: producto.stock,
          imageUrl: producto.imageUrl || "",
        });
      } catch (error) {
        setError(error instanceof Error ? error.message : "No se pudo cargar el producto");
      }
    }

    cargarProducto();
  }, [id]);

  function cambiar(campo: keyof ProductForm, valor: string) {
    if (campo === "price" || campo === "stock") {
      setForm({ ...form, [campo]: Number(valor) });
    } else {
      setForm({ ...form, [campo]: valor });
    }
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      if (id) {
        await updateProduct(id, form);
      } else {
        await createProduct(form);
      }

      navigate("/dashboard");
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo guardar");
    }
  }

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-lg px-5 py-6">
        <h1 className="mb-4 text-2xl font-bold">{id ? "Editar producto" : "Nuevo producto"}</h1>

        <form onSubmit={guardar} className="border bg-white p-5">
          {error && <p className="mb-4 bg-red-100 p-2 text-red-700">{error}</p>}

          <label className="mb-1 block text-sm">Nombre</label>
          <input required value={form.name} onChange={(event) => cambiar("name", event.target.value)} className="mb-3 w-full border px-2 py-2" />

          <label className="mb-1 block text-sm">Descripción</label>
          <textarea required value={form.description} onChange={(event) => cambiar("description", event.target.value)} className="mb-3 w-full border px-2 py-2" />

          <label className="mb-1 block text-sm">Categoría</label>
          <select value={form.category} onChange={(event) => cambiar("category", event.target.value)} className="mb-3 w-full border px-2 py-2">
            <option value="Laptops">Laptops</option>
            <option value="Smartphones">Smartphones</option>
            <option value="Monitores">Monitores</option>
            <option value="Periféricos">Periféricos</option>
            <option value="Audio">Audio</option>
          </select>

          <label className="mb-1 block text-sm">Precio</label>
          <input required type="number" value={form.price} onChange={(event) => cambiar("price", event.target.value)} className="mb-3 w-full border px-2 py-2" />

          <label className="mb-1 block text-sm">Stock</label>
          <input required type="number" value={form.stock} onChange={(event) => cambiar("stock", event.target.value)} className="mb-3 w-full border px-2 py-2" />

          <label className="mb-1 block text-sm">Imagen URL</label>
          <input value={form.imageUrl} onChange={(event) => cambiar("imageUrl", event.target.value)} className="mb-4 w-full border px-2 py-2" />

          <div className="flex gap-2">
            <button className="bg-blue-600 px-4 py-2 text-white">Guardar</button>
            <button type="button" onClick={() => navigate("/dashboard")} className="border px-4 py-2">
              Cancelar
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
