import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { deleteProduct, getProducts } from "../services/api";
import type { Product } from "../types";

export default function DashboardPage() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function cargarProductos() {
    setCargando(true);
    setError("");

    try {
      const data = await getProducts(pagina);
      setProductos(data.content);
      setTotalPaginas(data.totalPages || 1);
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudieron cargar los productos");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos();
  }, [pagina]);

  async function eliminar(id: number) {
    setError("");

    try {
      await deleteProduct(id);
      cargarProductos();
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo eliminar");
    }
  }

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-4xl px-5 py-6">
        <h1 className="mb-5 text-2xl font-bold">Productos</h1>

        {error && <p className="mb-4 bg-red-100 p-2 text-red-700">{error}</p>}

        {cargando ? (
          <p>Cargando...</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {productos.map((producto) => (
              <div key={producto.id} className="border bg-white p-4">
                <h2 className="mb-2 font-bold">{producto.name}</h2>
                <p className="text-sm">Categoría: {producto.category}</p>
                <p className="text-sm">Precio: S/ {producto.price}</p>
                <p className="text-sm">Stock: {producto.stock}</p>
                <p className="mb-4 text-sm">Estado: {producto.availability}</p>

                <div className="flex gap-2">
                  <Link to={`/products/${producto.id}`} className="border px-3 py-1 text-sm">
                    Editar
                  </Link>
                  <button onClick={() => eliminar(producto.id)} className="bg-red-600 px-3 py-1 text-sm text-white">
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={() => setPagina(pagina - 1)}
            disabled={pagina === 0}
            className="border bg-white px-3 py-1 disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm">
            Página {pagina + 1} de {totalPaginas}
          </span>

          <button
            onClick={() => setPagina(pagina + 1)}
            disabled={pagina + 1 >= totalPaginas}
            className="border bg-white px-3 py-1 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </main>
    </>
  );
}
