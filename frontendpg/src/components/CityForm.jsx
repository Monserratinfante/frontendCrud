import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

const CityForm = ({ city, countries, onSubmitSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    population: "",
    country_id: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (city) {
      setFormData({
        name: city.name || "",
        population: city.population || "",
        country_id: city.country_id || "",
      });
    }
  }, [city]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("El nombre de la ciudad es obligatorio");
      return;
    }
    if (!formData.country_id) {
      setError("Debes seleccionar un país");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const url = city ? `${API}/cities/${city.id}` : `${API}/cities`;
      const method = city ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          population: formData.population ? parseInt(formData.population) : null,
          country_id: parseInt(formData.country_id),
        }),
      });
      if (!res.ok) throw new Error();
      setFormData({ name: "", population: "", country_id: "" });
      if (onSubmitSuccess) onSubmitSuccess();
    } catch {
      setError("Error al guardar la ciudad");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="country-form">
      {error && <div className="error">{error}</div>}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="city-name">Nombre *</label>
          <input
            type="text"
            id="city-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={submitting}
            placeholder="Ej. Guadalajara"
          />
        </div>
        <div className="form-group">
          <label htmlFor="city-population">Población</label>
          <input
            type="number"
            id="city-population"
            name="population"
            value={formData.population}
            onChange={handleChange}
            disabled={submitting}
            placeholder="Ej. 1500000"
            min="0"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="city-country">País *</label>
        <select
          id="city-country"
          name="country_id"
          value={formData.country_id}
          onChange={handleChange}
          disabled={submitting}
        >
          <option value="">Seleccionar país...</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? "Guardando..." : city ? "Actualizar" : "Agregar ciudad"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default CityForm;