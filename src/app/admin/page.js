"use client";

import { useState, useEffect } from "react";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState("");

  const fetchBookings = async (date = "") => {
    setLoading(true);
    try {
      const url = date ? `/api/bookings?date=${date}` : "/api/bookings";
      const res = await fetch(url);
      const data = await res.json();
      setBookings(data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings(filterDate);
  }, [filterDate]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este agendamento?")) return;
    
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setBookings(bookings.filter(b => b.id !== id));
      }
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  const statusColors = {
    Agendado: "var(--primary)",
    Confirmado: "var(--success)",
    Concluído: "var(--foreground)",
    Cancelado: "var(--danger)",
  };

  return (
    <main style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <h1 style={{ color: "var(--foreground)" }}>Painel Administrativo</h1>
        <a href="/" style={{ textDecoration: "none", color: "var(--primary)", fontWeight: "600" }}>&larr; Voltar ao Início</a>
      </div>

      <div className="glass-card" style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "16px" }}>
        <label htmlFor="filterDate" style={{ whiteSpace: "nowrap" }}>Filtrar por data:</label>
        <input 
          type="date" 
          id="filterDate" 
          value={filterDate} 
          onChange={(e) => setFilterDate(e.target.value)} 
          style={{ maxWidth: "200px", marginTop: 0 }}
        />
        {filterDate && (
          <button onClick={() => setFilterDate("")} style={{ background: "transparent", color: "var(--danger)", padding: "0 8px" }}>
            Limpar filtro
          </button>
        )}
      </div>

      <div className="glass-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "40px", textAlign: "center" }}>Carregando agendamentos...</div>
        ) : bookings.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--foreground)", opacity: 0.7 }}>Nenhum agendamento encontrado.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "rgba(0,0,0,0.05)", borderBottom: "1px solid var(--card-border)" }}>
                  <th style={{ padding: "16px" }}>Data / Hora</th>
                  <th style={{ padding: "16px" }}>Cliente</th>
                  <th style={{ padding: "16px" }}>Contato</th>
                  <th style={{ padding: "16px" }}>Serviço</th>
                  <th style={{ padding: "16px" }}>Status</th>
                  <th style={{ padding: "16px", textAlign: "right" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} style={{ borderBottom: "1px solid var(--card-border)" }}>
                    <td style={{ padding: "16px" }}>
                      <div style={{ fontWeight: "600" }}>{booking.date.split("-").reverse().join("/")}</div>
                      <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>{booking.time}</div>
                    </td>
                    <td style={{ padding: "16px", fontWeight: "500" }}>{booking.name}</td>
                    <td style={{ padding: "16px" }}>{booking.phone}</td>
                    <td style={{ padding: "16px" }}>{booking.service}</td>
                    <td style={{ padding: "16px" }}>
                      <select 
                        value={booking.status} 
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        style={{ 
                          marginTop: 0, 
                          color: statusColors[booking.status], 
                          borderColor: statusColors[booking.status],
                          fontWeight: "600",
                          backgroundColor: "transparent"
                        }}
                      >
                        <option value="Agendado">Agendado</option>
                        <option value="Confirmado">Confirmado</option>
                        <option value="Concluído">Concluído</option>
                        <option value="Cancelado">Cancelado</option>
                      </select>
                    </td>
                    <td style={{ padding: "16px", textAlign: "right" }}>
                      <button 
                        onClick={() => handleDelete(booking.id)} 
                        style={{ background: "transparent", color: "var(--danger)", padding: "4px 8px" }}
                        title="Excluir"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
