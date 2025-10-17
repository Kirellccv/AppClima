import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, useColorScheme } from 'react-native';
import MapView, { UrlTile } from 'react-native-maps';

const API_KEY = "2fbe121054b76cc0ae5f37cb61f5a94a";

export default function MapScreen() {
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const accentColor = isDarkMode ? '#5bc0be' : '#FF8A3D';
  const textColor = isDarkMode ? '#e6f0ff' : '#2d150a';

  const mapStyle = isDarkMode ? mapDarkStyle : [];

  useFocusEffect(
    useCallback(() => {
      const loadLastLocation = async () => {
        try {
          const locationJson = await AsyncStorage.getItem('lastLocation');
          if (locationJson) {
            const parsed = JSON.parse(locationJson);
            const latitude = parsed.latitude ?? parsed.lat;
            const longitude = parsed.longitude ?? parsed.lon;
            setRegion({
              latitude,
              longitude,
              latitudeDelta: 0.5,
              longitudeDelta: 0.5,
            });
          }
        } catch (e) {
          console.error("Failed to load location for map", e);
        } finally {
          setLoading(false);
        }
      };
      loadLastLocation();
    }, [])
  );

  if (loading) {
    return <ActivityIndicator style={styles.loader} size="large" color={accentColor} />;
  }

  if (!region) {
    return (
      <View style={styles.loader}>
        <Text style={{ color: textColor }}>Visita la pestaña 'Clima' para establecer una ubicación.</Text>
      </View>
    );
  }

  const cloudTileUrl = `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        customMapStyle={mapStyle}
      >
        <UrlTile
          urlTemplate={cloudTileUrl}
          zIndex={1}
          opacity={0.6}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

const mapDarkStyle = [
  { "elementType": "geometry", "stylers": [ { "color": "#0b132b" } ] },
  { "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "elementType": "labels.text.stroke", "stylers": [ { "color": "#0b132b" } ] },
  { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "featureType": "poi.park", "elementType": "geometry", "stylers": [ { "color": "#1c2541" } ] },
  { "featureType": "poi.park", "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "featureType": "road", "elementType": "geometry", "stylers": [ { "color": "#3a506b" } ] },
  { "featureType": "road", "elementType": "geometry.stroke", "stylers": [ { "color": "#1b2b4d" } ] },
  { "featureType": "road", "elementType": "labels.text.fill", "stylers": [ { "color": "#e6f0ff" } ] },
  { "featureType": "road.highway", "elementType": "geometry", "stylers": [ { "color": "#3a506b" } ] },
  { "featureType": "road.highway", "elementType": "geometry.stroke", "stylers": [ { "color": "#1b2b4d" } ] },
  { "featureType": "road.highway", "elementType": "labels.text.fill", "stylers": [ { "color": "#e6f0ff" } ] },
  { "featureType": "transit", "elementType": "geometry", "stylers": [ { "color": "#1c2541" } ] },
  { "featureType": "transit.station", "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "featureType": "water", "elementType": "geometry", "stylers": [ { "color": "#132c4c" } ] },
  { "featureType": "water", "elementType": "labels.text.fill", "stylers": [ { "color": "#b7c6da" } ] },
  { "featureType": "water", "elementType": "labels.text.stroke", "stylers": [ { "color": "#132c4c" } ] }
];