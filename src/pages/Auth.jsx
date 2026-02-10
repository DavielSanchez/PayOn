import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Drawer from "../components/Drawer";

export default function Auth() {
  const [modalMode, setModalMode] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/home");
    }, 1500);
  };

  return (
    <div className="relative h-screen w-screen bg-[#457ae2] flex items-center justify-center overflow-hidden">
      <div
        className={
          isLoading ? "opacity-50 blur-sm scale-95 transition-all" : ""
        }
      >
        <img src="/PayOn_Logo.png" alt="Logo" className="w-40 mb-10 mx-auto" />
        <div className="flex flex-col gap-4 w-64">
          <button
            onClick={() => setModalMode("signIn")}
            className="bg-white py-3 rounded-xl text-[#457ae2] font-bold"
          >
            Sign In
          </button>
          <button
            onClick={() => setModalMode("signUp")}
            className="border-2 border-white/50 py-3 rounded-xl text-white font-bold"
          >
            Sign Up
          </button>
        </div>
      </div>

      <Drawer
        isOpen={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === "signIn" ? "Sign In" : "Sign Up"}
        footer={
          modalMode === "signIn" ? (
            <>
              Don't have an account?{" "}
              <span
                className="text-[#457ae2] font-bold cursor-pointer"
                onClick={() => setModalMode("signUp")}
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="text-[#457ae2] font-bold cursor-pointer"
                onClick={() => setModalMode("signIn")}
              >
                Sign In
              </span>
            </>
          )
        }
      >
        {/* Aquí inyectas el formulario según el modo */}
        <form className="flex flex-col gap-5" onSubmit={handleAuthSubmit}>
          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1">
              Username
            </label>
            <input
              required
              type="text"
              className="bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#457ae2] outline-none"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1">
              Password
            </label>
            <input
              required
              type="password"
              className="bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#457ae2] outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-[#457ae2] text-white font-bold rounded-xl p-4 mt-4 shadow-lg"
          >
            {isLoading
              ? "Cargando..."
              : modalMode === "signIn"
                ? "Ingresar"
                : "Registrarse"}
          </button>
        </form>
      </Drawer>

      {isLoading && (
        <div className="absolute inset-0 z-[100] bg-[#457ae2]/80 flex items-center justify-center text-white">
          Cargando...
        </div>
      )}
    </div>
  );
}
