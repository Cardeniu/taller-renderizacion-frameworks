import Image from "next/image";

export default function Home() {

  // Ejercicio 1
  const productos = [
    { id: 1, nombre: "Camiseta", precio: 25, categoria: { id: 1, nombre: "Ropa" } },
    { id: 2, nombre: "Zapatos deportivos", precio: 60, categoria: { id: 2, nombre: "Calzado" }
    },
    { id: 3, nombre: "Gorra", precio: 15, categoria: { id: 1, nombre: "Ropa" } },
    { id: 4, nombre: "Pantalón", precio: 40, categoria: { id: 1, nombre: "Ropa" } },
    { id: 5, nombre: "Bolso", precio: 30, categoria: { id: 3, nombre: "Accesorios" } },
  ];

  // Ejericio 2
  const usuarios = [
    { id: 1, nombre: "Ana", direccion: { calle: "Calle 10", ciudad: "Bogotá", pais: "Colombia"
    } },
    { id: 2, nombre: "Luis", direccion: { calle: "Av. Reforma", ciudad: "Ciudad de México",
    pais: "México" } },
    { id: 3, nombre: "Marta", direccion: { calle: "Gran Vía", ciudad: "Madrid", pais: "España"
    } },
    { id: 4, nombre: "John", direccion: { calle: "Main St", ciudad: "New York", pais: "USA" }
    },
    { id: 5, nombre: "Pedro", direccion: { calle: "Rua Augusta", ciudad: "Lisboa", pais:
    "Portugal" } },
  ];


  // Ejericio 3
  const cursos = [
    { id: 1, nombre: "React", modulos: [{ nombre: "Componentes" }, { nombre: "Hooks" }] },
    { id: 2, nombre: "Next.js", modulos: [{ nombre: "SSR" }, { nombre: "Static Props" }] },
    { id: 3, nombre: "Node.js", modulos: [{ nombre: "Express" }, { nombre: "Middlewares" }]
    },
    { id: 4, nombre: "Django", modulos: [{ nombre: "Modelos" }, { nombre: "Templates" }] },
    { id: 5, nombre: "Flutter", modulos: [{ nombre: "Widgets" }, { nombre: "State Management" }] },
  ];


  // Ejericio 4
  const pedidos = [
    { id: 1, cliente: "Ana", productos: [{ nombre: "Camiseta", cantidad: 2 }, { nombre:
    "Gorra", cantidad: 1 }] },
    { id: 2, cliente: "Luis", productos: [{ nombre: "Zapatos", cantidad: 1 }, { nombre:
    "Bolso", cantidad: 2 }] },
    { id: 3, cliente: "Marta", productos: [{ nombre: "Pantalón", cantidad: 3 }] },
    { id: 4, cliente: "John", productos: [{ nombre: "Sudadera", cantidad: 1 }, { nombre:
    "Gorra", cantidad: 2 }] },
    { id: 5, cliente: "Pedro", productos: [{ nombre: "Camiseta", cantidad: 5 }] },
  ];

  // Ejericio 5
  const blogs = [
    {
      id: 1,
      titulo: "Aprendiendo React",
      autor: { nombre: "Ana", pais: "Colombia" },
      categorias: ["JavaScript", "Frontend"],
      comentarios: [
        {
          usuario: "Luis",
          texto: "Muy útil",
          respuestas: [
            {
              usuario: "Marta",
              texto: "Totalmente de acuerdo",
              reacciones: [
                { tipo: "like", usuario: { nombre: "Pedro", rol: "Estudiante" } },
                { tipo: "love", usuario: { nombre: "John", rol: "Desarrollador" } }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 2,
      titulo: "Next.js SSR",
      autor: { nombre: "Luis", pais: "México" },
      categorias: ["JavaScript", "SSR"],
      comentarios: [
        {
          usuario: "Marta",
          texto: "Interesante",
          respuestas: [
            {
              usuario: "Ana",
              texto: "Lo probaré",
              reacciones: [
                { tipo: "like", usuario: { nombre: "Luis", rol: "Frontend Dev" } }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 3,
      titulo: "Node.js API",
      autor: { nombre: "John", pais: "USA" },
      categorias: ["Backend", "API"],
      comentarios: [
        {
          usuario: "Pedro",
          texto: "Me sirvió mucho",
          respuestas: [
            {
              usuario: "Luis",
              texto: "Gracias por compartir",
              reacciones: [
                { tipo: "clap", usuario: { nombre: "Ana", rol: "Fullstack Dev" } }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 4,
      titulo: "Django ORM",
      autor: { nombre: "Marta", pais: "España" },
      categorias: ["Backend", "Python"],
      comentarios: [
        {
          usuario: "Ana",
          texto: "Claro y conciso",
          respuestas: [
            {
              usuario: "John",
              texto: "Lo usaré en mi proyecto",
              reacciones: [
                { tipo: "like", usuario: { nombre: "Luis", rol: "Backend Dev" } }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 5,
      titulo: "Flutter Widgets",
      autor: { nombre: "Pedro", pais: "Portugal" },
      categorias: ["Mobile", "UI"],
      comentarios: [
        {
          usuario: "Luis",
          texto: "Genial explicación",
          respuestas: [
            {
              usuario: "Marta",
              texto: "Muy claro todo",
              reacciones: [
                { tipo: "love", usuario: { nombre: "Ana", rol: "UI Designer" } }
              ]
            }
          ]
        }
      ]
    }
  ];


  return (
    <div className="font-sans flex flex-col items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {/* Ejercicio 1 */}
      <table className="w-[600px] border border-gray-400 border-collapse">
        <thead>
          <tr className="bg-gray-700 text-white">
            <th className="border border-gray-400 p-2">Producto</th>
            <th className="border border-gray-400 p-2">Precio</th>
            <th className="border border-gray-400 p-2">Categoría</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id} className="bg-gray-100 text-black">
              <td className="border border-gray-400 p-2">{producto.nombre}</td>
              <td className="border border-gray-400 p-2">${producto.precio}</td>
              <td className="border border-gray-400 p-2">{producto.categoria.nombre}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Ejercicio 2 */}
      <table className="w-[600px] border border-gray-400 border-collapse">
        <thead>
          <tr className="bg-gray-700 text-white">
            <th className="border border-gray-400 p-2">Nombre</th>
            <th className="border border-gray-400 p-2">Calle</th>
            <th className="border border-gray-400 p-2">Ciudad</th>
            <th className="border border-gray-400 p-2">País</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id} className="bg-gray-200 text-black">
              <td className="border border-gray-400 p-2">{usuario.nombre}</td>
              <td className="border border-gray-400 p-2">{usuario.direccion.calle}</td>
              <td className="border border-gray-400 p-2">{usuario.direccion.ciudad}</td>
              <td className="border border-gray-400 p-2">{usuario.direccion.pais}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Ejercicio 3 */}
      <table className="w-[600px] border border-gray-400 border-collapse">
        <thead>
          <tr className="bg-gray-700 text-white">
            <th className="border border-gray-400 p-2">Curso</th>
            <th className="border border-gray-400 p-2">Módulos</th>
          </tr>
        </thead>
        <tbody>
          {cursos.map((curso) => (
            <tr key={curso.id} className="bg-gray-200 text-black">
              <td className="border border-gray-400 p-2">{curso.nombre}</td>
              <td className="border border-gray-400 p-2">
                <ul className="list-disc list-inside">
                  {curso.modulos.map((mod, index) => (
                    <li key={index}>{mod.nombre}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>


      {/* Ejercicio 4 */}
      <table className="w-[600px] border border-gray-400 border-collapse">
        <thead>
          <tr className="bg-gray-700 text-white">
            <th className="border border-gray-400 p-2">Cliente</th>
            <th className="border border-gray-400 p-2">Productos</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id} className="bg-gray-200 text-black">
              <td className="border border-gray-400 p-2">{pedido.cliente}</td>
              <td className="border border-gray-400 p-2">
                <ul className="list-disc list-inside">
                  {pedido.productos.map((prod, index) => (
                    <li key={index}>
                      {prod.nombre} — <span className="font-semibold">{prod.cantidad}</span>
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Ejercicio 5 */}
      <table className="w-[900px] border border-gray-400 border-collapse">
  <thead>
    <tr className="bg-gray-700 text-white">
      <th className="border border-gray-400 p-2">Título</th>
      <th className="border border-gray-400 p-2">Autor</th>
      <th className="border border-gray-400 p-2">Categorías</th>
      <th className="border border-gray-400 p-2">Comentarios</th>
    </tr>
  </thead>
  <tbody>
    {blogs.map((blog) => (
      <tr key={blog.id} className="bg-gray-100 text-black align-top">
        {/* Blog info */}
        <td className="border border-gray-400 p-2 font-bold">{blog.titulo}</td>
        <td className="border border-gray-400 p-2">
          {blog.autor.nombre} ({blog.autor.pais})
        </td>
        <td className="border border-gray-400 p-2">
          <ul className="list-disc list-inside">
            {blog.categorias.map((cat, i) => (
              <li key={i}>{cat}</li>
            ))}
          </ul>
        </td>

        {/* Comentarios */}
        <td className="border border-gray-400 p-2">
          <ul className="list-disc list-inside">
            {blog.comentarios.map((comentario, i) => (
              <li key={i} className="mb-2">
                <span className="font-medium">{comentario.usuario}:</span>{" "}
                {comentario.texto}
                {/*Respuestas*/}
                <ul className="list-disc list-inside ml-4">
                  {comentario.respuestas.map((respuesta, j) => (
                    <li key={j} className="mb-1">
                      <span className="font-medium">{respuesta.usuario}:</span>{" "}
                      {respuesta.texto}
                      {/*Reacciones*/}
                      <ul className="list-disc list-inside ml-6">
                        {respuesta.reacciones.map((reac, k) => (
                          <li key={k}>
                            <span className="italic">{reac.tipo}</span> —{" "}
                            {reac.usuario.nombre} (
                            <span className="text-gray-600">
                              {reac.usuario.rol}
                            </span>
                            )
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
}
