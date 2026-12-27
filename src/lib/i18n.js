import { createContext, useContext, useEffect, useState } from "react";

const LangContext = createContext({ lang: "vi", setLang: () => {}, t: (vi) => vi });

const initial = () => {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "vi") return q;
  return localStorage.getItem("zini-lang") === "en" ? "en" : "vi";
};

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("zini-lang", lang);
  }, [lang]);
  const t = (vi, en) => (lang === "en" ? en : vi);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
