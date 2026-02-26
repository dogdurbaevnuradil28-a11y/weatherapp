interface SidebarProps {
  clouds: number;
  humidity: number;
  wind: number;
  rain: string;
  setCity?: (city: string) => void; // void бул эч нерсеге кайтарбайт дегенди билдирет, ал эми setCity функциясы болушу мүмкүн экенин билдирет. Эгер бул функцияны колдонуу керек болсо, аны props катары өткөрүп берүү керек.
}

const Sidebar = ({ clouds, humidity, wind, rain, setCity }: SidebarProps) => {
  return (
    <div className="sidebar">
      <div className="search-section">
        <input type="text" placeholder="Another location" onChange={(e) => setCity && setCity(e.target.value)} />
        <button className="search-btn">🔍</button>
      </div>

      <div className="details">
        <h3>Weather Details</h3>
        <div className="detail-row">
          <span>Cloudy</span>
          <span>{clouds}%</span>
        </div>
        <div className="detail-row">
          <span>Humidity</span>
          <span>{humidity}%</span>
        </div>
        <div className="detail-row">
          <span>Wind</span>
          <span>{wind}km/h</span>
        </div>
        <div className="detail-row">
          <span>Rain</span>
          <span>{rain}mm</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;