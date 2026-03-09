import CountryList from './components/CountryList';
import CityList from './components/CityList';
import './App.css';

function App() {
  return (
    <div>
      <header className="app-header">
        <h1>Administrador de Países</h1>
        <p>Gestiona países y ciudades del mundo</p>
      </header>
      <main>
        <CountryList />
        <div className="section-divider">
          <span>Ciudades</span>
        </div>
        <CityList />
      </main>
      <footer className="app-footer">
        <p>CRUD de Países © 2026</p>
      </footer>
    </div>
  );
}

export default App;