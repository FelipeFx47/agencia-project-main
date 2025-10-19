export default function Register() {
  return (
    <section className="flex flex-col items-center justify-center py-20">
      <h2 className="text-3xl font-bold text-primary mb-6">Crear Cuenta</h2>
      <form className="bg-white p-6 rounded-xl shadow-soft w-full max-w-sm space-y-4">
        <input type="text" placeholder="Nombre completo" className="w-full p-3 border rounded-xl" />
        <input type="email" placeholder="Correo electrónico" className="w-full p-3 border rounded-xl" />
        <input type="password" placeholder="Contraseña" className="w-full p-3 border rounded-xl" />
        <button type="submit" className="bg-primary text-white py-2 px-4 rounded-xl w-full hover:opacity-90">
          Registrarme
        </button>
      </form>
    </section>
  );
}
