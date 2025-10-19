export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="flex items-center gap-2">
        <img
          src="https://cdn-icons-png.flaticon.com/512/889/889647.png"
          alt="Vision 360"
          className="w-8 h-8"
        />
        <h1 className="text-xl font-bold text-indigo-700">Vision 360</h1>
      </div>
      <ul className="flex gap-8">
        <li><a href="/">Inicio</a></li>
        <li><a href="/servicios">Servicios</a></li>
        <li><a href="/por-que-elegirnos">Por qué elegirnos</a></li>
      </ul>
      <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-full shadow-md transition-all duration-300">
        Iniciar sesión
      </button>
    </nav>
  );
}
