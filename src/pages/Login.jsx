import "./login.css";
import { useState } from "react";
import { supabase } from "../supabase/client.js";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await supabase.auth.signInWithOtp({
        email: email,
      });
      toast.success("Correo enviado 💌", {
        className: "glass-toast toast-success",
      });

      console.log("respuesta", response);
    } catch (error) {
      console.error("Error al enviar el enlace mágico:", error);
      toast.error("❌ No se pudo enviar el enlace. Intenta de nuevo");
    }

    console.log("Enviar enlace mágico a:", email);
  };
  return (
    <div className="glass-card text-center">
      <div className="icon-circle">
        <i className="fa-solid fa-envelope-open-text"></i>
      </div>

      <h2 className="title mb-1">Bienvenid@</h2>
      <p className="subtitle mb-4">
        Inicia sesión con un enlace mágico enviado a tu correo
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3 text-start">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            placeholder="tucorreo@email.com"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-magic w-100 mt-3">
          Enviar enlace mágico
        </button>
      </form>

      <p className="footer-text mt-4">
        Te enviaremos un enlace seguro para iniciar sesión sin contraseña.
      </p>
    </div>
  );
}
