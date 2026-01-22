import React, { useState } from "react";
import { useAppContext } from "../contexts/AppProvider";
import { useTranslation } from "react-i18next";

function Login() {
  const { login, register } = useAppContext();
  const { t } = useTranslation();

  const [state, setState] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (state === "sign-up") {
        await register({ name, email, password });
        setState("login");
      } else {
        await login({ email, password });
      }
    } catch (err) {
      setError(t("common.somethingWentWrong"));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-gray-100 to-white">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full sm:w-96 text-gray-700">
        <div className="border-b border-gray-200 px-2 py-6 mb-6">
          <div className="flex justify-center gap-2 items-center text-3xl font-black text-green-500">
            <img src="./logo.png" className="size-12" alt="Logo" />
            <h1>sola-tracker</h1>
          </div>
          <p className="text-sm font-semibold mt-2 text-center">{t("app.tagline")}</p>
        </div>

        <h2 className="text-3xl font-semibold text-gray-900 text-center mb-4">
          {state === "sign-up" ? t("auth.createAccount") : t("auth.login")}
        </h2>
        <p className="text-center text-sm mb-6 text-gray-500">
          {state === "sign-up" ? t("auth.createYourAccount") : t("auth.loginTitle")}
        </p>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit}>
          {state === "sign-up" && (
            <div className="mb-4">
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t("auth.fullName")}
                required
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
            </div>
          )}

          <div className="mb-4">
            <input
              type="email"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t("auth.email")}
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t("auth.password")}
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? t("common.pleaseWait") : state === "sign-up" ? t("auth.signUp") : t("auth.login")}
          </button>
        </form>

        <div className="text-center mt-4">
          {state === "sign-up" ? (
            <p className="text-sm text-gray-500">
              {t("auth.alreadyHaveAccount")}{" "}
              <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setState("login")}>
                {t("auth.loginHere")}
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              {t("auth.dontHaveAccount")}{" "}
              <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setState("sign-up")}>
                {t("auth.signUp")}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
