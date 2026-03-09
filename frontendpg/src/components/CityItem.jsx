const CityItem = ({ city, countryName, onEdit, onDelete }) => {
  const formatPop = (n) => {
    if (!n) return "No especificada";
    return new Intl.NumberFormat("es-MX").format(n);
  };

  return (
    <div className="country-item city-item">
      <div className="city-left">
        <div className="city-flag-dot" />
        <div className="country-info">
          <h3>{city.name}</h3>
          <div className="country-meta">
            <p>
              <strong>Población</strong>
              {formatPop(city.population)}
            </p>
            <p>
              <strong>País</strong>
              {countryName || `ID ${city.country_id}`}
            </p>
          </div>
        </div>
      </div>
      <div className="country-actions">
        <button className="edit-btn" onClick={onEdit}>Editar</button>
        <button className="delete-btn" onClick={onDelete}>Eliminar</button>
      </div>
    </div>
  );
};

export default CityItem;