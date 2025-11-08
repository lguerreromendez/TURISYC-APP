// --- Configuración Supabase ---
const SUPABASE_URL = '';
const SUPABASE_ANON_KEY = ''; // reemplaza con tu API Key

import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, PermissionsAndroid, Platform, ScrollView, Button, Text, AppState} from 'react-native';
import { WebView } from 'react-native-webview';
import Geolocation from '@react-native-community/geolocation';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const categories = ["todos", "monumento", "museo", "parque", "gastronomía"];






const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- Función para calcular la dirección de movimiento (bearing) ---
const getBearing = (start, end) => {
  const lat1 = start.lat * Math.PI / 180;
  const lat2 = end.lat * Math.PI / 180;
  const dLng = (end.lng - start.lng) * Math.PI / 180;

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  let brng = Math.atan2(y, x) * 180 / Math.PI;
  brng = (brng + 360) % 360;
  return brng;
};



export default function MapScreen({ navigation }) {
  const [userLocation, setUserLocation] = useState(null);
  const [prevLocation, setPrevLocation] = useState(null);
  const [bearing, setBearing] = useState(0);
  const [points, setPoints] = useState([]);
  const webViewRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [showMenu, setShowMenu] = useState(false);
  

  const filteredPoints =
  selectedCategory === "todos"
    ? points
    : points.filter(p => p.category === selectedCategory);



  

  // --- Pedir permisos y actualizar ubicación ---
  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) startUpdatingLocation();
      } else startUpdatingLocation();
    };

    const startUpdatingLocation = () => {
      Geolocation.getCurrentPosition(
        pos => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLocation(loc);
          setPrevLocation(loc);
        },
        err => console.log(err),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );

      Geolocation.watchPosition(
        pos => {
          const newLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          if (prevLocation) {
            const angle = getBearing(prevLocation, newLoc);
            setBearing(angle);
          }
          setPrevLocation(newLoc);
          setUserLocation(newLoc);
        },
        err => console.log(err),
        { enableHighAccuracy: true, distanceFilter: 5 }
      );
    };

    requestLocationPermission();
  }, [prevLocation]);

  // --- Fetch de puntos desde Supabase ---
// Dentro de tu componente MapScreen
useEffect(() => {
  const fetchPoints = async () => {
    try {
      // 1️⃣ Cargar cache si existe
      const cached = await AsyncStorage.getItem('cached_points');
      if (cached) {
        const cachedData = JSON.parse(cached);
        setPoints(cachedData);
      }

      // 2️⃣ Luego fetch desde Supabase solo al arrancar
      const response = await fetch(`${SUPABASE_URL}?select=*`, {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Accept: 'application/json',
          },
        });
      const data = await response.json();
      
  

      const transformed = data.map(p => ({
        name: p.name,
        coords: [p.lat, p.lng],
        info: p.info || '',
        image: p.image || '',
        mapLink: p.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}`,
        category: (p.category || 'otro').toLowerCase(), 
      }));
      setPoints(transformed);
      await AsyncStorage.setItem('cached_points', JSON.stringify(transformed));
    } catch (err) {
      console.log('Error cargando puntos:', err);
    }
  };

  fetchPoints();

  // 3️⃣ Limpiar cache al cerrar app / pasar a background
  const handleAppStateChange = nextAppState => {
    if (nextAppState === 'background') {
      AsyncStorage.removeItem('cached_points');
    }
  };

  const subscription = AppState.addEventListener('change', handleAppStateChange);

  return () => subscription.remove();
}, []);


  // --- Enviar datos a WebView ---
  useEffect(() => {
  if (webViewRef.current && userLocation) {
    const filteredPoints =
    selectedCategory.toLowerCase() === "todos"
    ? points
    : points.filter(
        p => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );

    webViewRef.current.postMessage(
      JSON.stringify({
        type: 'UPDATE_USER',
        location: userLocation,
        bearing,
        points: filteredPoints // ✅ Enviamos solo los filtrados
      })
    );
  }
}, [userLocation, bearing, points, selectedCategory]);


  // --- HTML del mapa ---
  const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
<style>
  html, body { height: 100%; margin: 0; padding: 0; }
  #map { height: 100%; width: 100%; }
  .user-icon-rotate svg { transform-origin: 50% 50%; transition: transform 0.2s linear; }
  .custom-tooltip { background-color: rgba(0,17,255,0.67); color: white; border-radius: 4px; padding: 2px 4px; }
  .search-container { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 1000; display: flex; flex-direction: column; gap: 5px; background: rgba(255,255,255,0.9); padding: 5px; border-radius: 8px; }
  .search-container input { padding: 5px; width: 200px; border-radius: 4px; border: 1px solid #ccc; }
  .search-container button { padding: 5px; border-radius: 4px; border: 1px solid #007bff; background-color: #007bff; color: white; font-weight: bold; cursor: pointer; }
  #suggestions { list-style:none; padding:0; margin:0; max-height:100px; overflow-y:auto; background:white; border:1px solid #ccc; border-radius:4px; }
  #suggestions li { padding:4px; cursor:pointer; }
</style>
</head>
<body>
<div id="map"></div>
<div class="search-container">
  <input id="cityInput" type="text" placeholder="Buscar ciudad o punto turístico..." autocomplete="off"/>
  <ul id="suggestions"></ul>
  <div style="display:flex; gap:5px; margin-top:5px;">
    <button id="searchBtn">Buscar</button>
    <button id="myLocationBtn">Mi ubicación</button>
  </div>
</div>
<script>
  var map = L.map('map').setView([37.676, -1.7], 17);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  var userMarker = null;
  var lastUserLocation = null;
  var points = [];
  var markers = [];

  var markersLoaded = false;

  function renderMarkers() {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
  points.forEach(p => {
    const m = createMarker(p);
    markers.push(m);
  });
}


  function createMarker(p) {
    const zoom = map.getZoom();
    const size = Math.max(25, 25 * (zoom / 17));
    var icon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconSize: [size, size * 1.64],
      iconAnchor: [size/2, size * 1.64],
    });
    var marker = L.marker([p.coords[0], p.coords[1]], {icon}).addTo(map)
      .bindTooltip('<div class="custom-tooltip">' + p.name + '</div>', {
        permanent: zoom >= 16,
        direction: 'top',
        offset: [0, -30]
      });
    marker.on('click', function() {
      window.ReactNativeWebView.postMessage(JSON.stringify(p));
    });
    return marker;
  }

  function renderMarkers() {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
  points.forEach(p => {
    const m = createMarker(p);
    markers.push(m);
  });
}


  map.on('zoomend', renderMarkers);

  function centerUser() {
    if (lastUserLocation) map.setView([lastUserLocation.lat, lastUserLocation.lng], 17);
  }

  const cityInput = document.getElementById('cityInput');
  const suggestions = document.getElementById('suggestions');
  let debounceTimer;

  function searchCity(query) {
    if (!query) return;
    fetch(\`https://nominatim.openstreetmap.org/search?format=json&limit=2&q=\${query}\`)
      .then(res => res.json())
      .then(data => {
        suggestions.innerHTML = '';
        if (data && data.length > 0) {
          const place = data[0];
          const zoomLevel = 12;
          map.setView([place.lat, place.lon], zoomLevel);
          const li = document.createElement('li');
          li.textContent = place.display_name;
          li.addEventListener('click', () => {
            map.setView([place.lat, place.lon], zoomLevel);
            cityInput.value = place.display_name;
            suggestions.innerHTML = '';
          });
          suggestions.appendChild(li);
        }
      });
  }

  cityInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => searchCity(cityInput.value.trim()), 400);
  });

  cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      searchCity(cityInput.value.trim());
      suggestions.innerHTML = '';
    }
  });

  document.getElementById('searchBtn').addEventListener('click', () => {
    searchCity(cityInput.value.trim());
  });
  document.getElementById('myLocationBtn').addEventListener('click', centerUser);

  // Variable para controlar si los markers ya fueron cargados
var markersLoaded = false;

document.addEventListener("message", function(event) {
  var data = JSON.parse(event.data);

  if (data.type === "UPDATE_USER") {
    var loc = data.location;
    var angle = data.bearing;
    lastUserLocation = loc;

    // --- Actualizar los puntos cada vez ---
    if (data.points) {
      points = data.points;
      renderMarkers(); // Se eliminan los anteriores y se muestran los filtrados
    }

    // --- Actualizar la posición del usuario ---
    if (!userMarker) {
      var userIcon = L.divIcon({
        className: "user-icon-rotate",
        html: '<svg width="40" height="40" viewBox="0 0 24 24"><polygon points="12,0 24,24 12,18 0,24" fill="red"/></svg>',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });
      userMarker = L.marker([loc.lat, loc.lng], { icon: userIcon }).addTo(map);
    } else {
      userMarker.setLatLng([loc.lat, loc.lng]);
    }

    // --- Rotar el icono según el bearing ---
    var elem = document.querySelector('.user-icon-rotate svg');
    if (elem) elem.style.transform = 'rotate(' + angle + 'deg)';
  }
});


</script>
</body>
</html>
`;

      return (
    <View style={styles.container}>
      {/* 🔹 Botón desplegable "Aplicación" */}
      <View style={styles.menuContainer}>
        <View>
          <Button
            title="App "
            color="#057074ff"
            onPress={() => setShowMenu(!showMenu)}
          />
          {showMenu && (
            <View style={styles.dropdown}>
              <Button title="ℹ️ Info" onPress={() => alert("Versión 1.0 - TurismoApp")} />
              <Button title="👤 Usuario" onPress={() => alert("Usuario: invitado")} />
              <Text style={styles.dropdownTitle}>🗂 Filtro</Text>
              {categories.map(cat => (
                <Button
                  key={cat}
                  title={cat}
                  color={selectedCategory === cat ? "#1E90FF" : "#888"}
                  onPress={() => {
                    setSelectedCategory(cat);
                    setShowMenu(false);
                  }}
                />
              ))}
            </View>
          )}
        </View>
      </View>

      {/* 🔹 WebView con el mapa */}
      <WebView
        ref={webViewRef}
        source={{ html }}
        style={styles.map}
        javaScriptEnabled={true}
        onMessage={(event) => {
          const point = JSON.parse(event.nativeEvent.data);
          navigation.navigate('Informacion', { point });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },

  // 🔹 Menú desplegable
  menuContainer: {
    position: "absolute",
    top: 25,
    right: 10,
    zIndex: 2000,
  },
  dropdownMenu: {
    marginTop: 5,
    backgroundColor: "white",
    borderRadius: 8,
    padding: 8,
    elevation: 4,
    width: 180,
  },
  filterTitle: {
    marginTop: 5,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
});




