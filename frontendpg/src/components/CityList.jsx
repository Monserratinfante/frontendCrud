import { useEffect, useState } from "react";
import CityItem from "./CityItem";
import CityForm from "./CityForm";

const API = "http://localhost:5000/api";

function CityList() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const fetchCities = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/cities`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCities(data);
      setError(null);
    } catch {
      setError("Error al cargar las ciudades");
    } finally {
      setLoading(false);
    }
  };

  const fetchCountries = async () => {
    try {
      const res = await fetch(`${API}/countries`);
      if (!res.ok) throw new Error();
      setCountries(await res.json());
    } catch {
      // silently fail — countries are optional for display
    }
  };

  useEffect(() => {
    fetchCities();
    fetchCountries();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta ciudad?")) return;
    try {
      const res = await fetch(`${API}/cities/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setCities((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError("Error al eliminar la ciudad");
    }
  };

  const handleFormSubmit = () => {
    fetchCities();
    setEditingId(null);
  };

  const getCountryName = (country_id) => {
    const c = countries.find((c) => c.id === country_id);
    return c ? c.name : null;
  };

  if (loading) return <div className="loading-state">Cargando ciudades</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="country-list">
      {!editingId && (
        <div className="new-country">
          <h3>Agregar Ciudad</h3>
          <CityForm countries={countries} onSubmitSuccess={handleFormSubmit} />
        </div>
      )}

      <div className="stats-bar">
        <h2>Ciudades</h2>
        <span className="country-count">{cities.length} registradas</span>
      </div>

      <div className="countries">
        {cities.length === 0 ? (
          <p>No hay ciudades registradas aún.</p>
        ) : (
          cities.map((city, i) => (
            <div key={city.id} style={{ animationDelay: `${i * 0.05}s` }}>
              {editingId === city.id ? (
                <div className="edit-form">
                  <h3>Editar Ciudad</h3>
                  <CityForm
                    city={city}
                    countries={countries}
                    onSubmitSuccess={handleFormSubmit}
                    onCancel={() => setEditingId(null)}
                  />
                </div>
              ) : (
                <CityItem
                  city={city}
                  countryName={getCountryName(city.country_id)}
                  onEdit={() => setEditingId(city.id)}
                  onDelete={() => handleDelete(city.id)}
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CityList;