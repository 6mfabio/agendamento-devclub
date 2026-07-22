"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const [availableTimes, setAvailableTimes] = useState([]);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'loading', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const services = [
    "Corte de Cabelo",
    "Barba",
    "Corte + Barba",
    "Coloração",
    "Tratamento Capilar",
  ];

  useEffect(() => {
    if (formData.date) {
      setLoadingTimes(true);
      fetch(`/api/available-times?date=${formData.date}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.availableTimes) {
            setAvailableTimes(data.availableTimes);
          } else {
            setAvailableTimes([]);
          }
          setLoadingTimes(false);
          // Reset time if currently selected time is no longer available
          if (formData.time && !data.availableTimes?.includes(formData.time)) {
            setFormData((prev) => ({ ...prev, time: "" }));
          }
        })
        .catch((error) => {
          console.error(error);
          setLoadingTimes(false);
        });
    } else {
      setAvailableTimes([]);
    }
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao realizar agendamento");
      }

      setSubmitStatus("success");
      setFormData({ name: "", phone: "", service: "", date: "", time: "" });
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error.message);
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div className="glass-card" style={{ maxWidth: "500px", width: "100%" }}>
        <h1 style={{ textAlign: "center", marginBottom: "24px", color: "var(--primary)" }}>Agendar Serviço</h1>
        
        {submitStatus === "success" ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
            <h2 style={{ color: "var(--success)", marginBottom: "8px" }}>Agendamento Confirmado!</h2>
            <p style={{ marginBottom: "24px" }}>Seu horário foi reservado com sucesso.</p>
            <button className="primary" onClick={() => setSubmitStatus(null)}>Fazer novo agendamento</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            
            {submitStatus === "error" && (
              <div style={{ background: "rgba(239, 68, 68, 0.1)", color: "var(--danger)", padding: "12px", borderRadius: "8px", border: "1px solid var(--danger)" }}>
                {errorMessage}
              </div>
            )}

            <div>
              <label htmlFor="name">Nome Completo</label>
              <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Seu nome" />
            </div>

            <div>
              <label htmlFor="phone">Telefone</label>
              <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="(11) 99999-9999" />
            </div>

            <div>
              <label htmlFor="service">Serviço</label>
              <select id="service" name="service" required value={formData.service} onChange={handleChange}>
                <option value="" disabled>Selecione um serviço</option>
                {services.map((srv) => (
                  <option key={srv} value={srv}>{srv}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ flex: 1 }}>
                <label htmlFor="date">Data</label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  required 
                  value={formData.date} 
                  onChange={handleChange} 
                  min={new Date().toISOString().split("T")[0]} 
                />
              </div>

              <div style={{ flex: 1 }}>
                <label htmlFor="time">Horário</label>
                <select id="time" name="time" required value={formData.time} onChange={handleChange} disabled={!formData.date || loadingTimes}>
                  <option value="" disabled>{loadingTimes ? "Carregando..." : "Selecione o horário"}</option>
                  {availableTimes.length > 0 ? (
                    availableTimes.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))
                  ) : formData.date && !loadingTimes ? (
                    <option value="" disabled>Sem horários</option>
                  ) : null}
                </select>
              </div>
            </div>

            <button type="submit" className="primary" style={{ marginTop: "8px" }} disabled={submitStatus === "loading"}>
              {submitStatus === "loading" ? "Agendando..." : "Confirmar Agendamento"}
            </button>
          </form>
        )}
      </div>
      
      <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <a href="/admin" style={{ color: "var(--foreground)", opacity: 0.6, fontSize: "14px", textDecoration: "none" }}>Área Admin &rarr;</a>
      </div>
    </main>
  );
}
