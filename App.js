import 'react-native-gesture-handler';
import 'react-native-reanimated';

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput
} from 'react-native';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';
import Animated, { SlideInLeft } from 'react-native-reanimated';
import NetInfo from "@react-native-community/netinfo";

// Navigation
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

//////////////////////////////////////////////////
// MAIN APP
//////////////////////////////////////////////////
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Details" component={PlanetDetails} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

//////////////////////////////////////////////////
// HOME
//////////////////////////////////////////////////
function Home() {
  const [screen, setScreen] = useState('planets');
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  if (!isConnected) {
    return (
      <View style={styles.center}>
        <Text>No internet connection</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.nav}>
        <NavButton label="Planets" onPress={() => setScreen('planets')} />
        <NavButton label="Films" onPress={() => setScreen('films')} />
        <NavButton label="Ships" onPress={() => setScreen('ships')} />
      </View>

      {screen === 'planets' && <Planets />}
      {screen === 'films' && <Films />}
      {screen === 'ships' && <Ships />}
    </SafeAreaView>
  );
}

//////////////////////////////////////////////////
// NAV BUTTON
//////////////////////////////////////////////////
function NavButton({ label, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}

//////////////////////////////////////////////////
// PLANETS (WITH SWIPE)
//////////////////////////////////////////////////
function Planets() {
  const navigation = useNavigation();

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.swapi.tech/api/planets')
      .then(res => res.json())
      .then(json => setData(json.results || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Loading planets..." />;

  return (
    <>
      <Text style={styles.title}>Planets</Text>

      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView>
        {data
          .filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map(item => (
            <Swipeable
              key={item.uid}
              renderRightActions={() => (
                <TouchableOpacity
                  style={styles.swipeButton}
                  onPress={() => {
                    navigation.navigate("Details", { planet: item });
                  }}
                >
                  <Text style={{ color: 'white' }}>View</Text>
                </TouchableOpacity>
              )}
            >
              <Item text={item.name} />
            </Swipeable>
          ))}
      </ScrollView>
    </>
  );
}

//////////////////////////////////////////////////
// FILMS
//////////////////////////////////////////////////
function Films() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.swapi.tech/api/films')
      .then(res => res.json())
      .then(json => setData(json.result || json.results || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Loading films..." />;

  return (
    <>
      <Text style={styles.title}>Films</Text>

      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView>
        {data
          .filter(item => {
            const title = item.properties?.title || item.title;
            return title.toLowerCase().includes(search.toLowerCase());
          })
          .map((item, index) => {
            const title = item.properties?.title || item.title;
            return <Item key={index} text={title} />;
          })}
      </ScrollView>
    </>
  );
}

//////////////////////////////////////////////////
// SHIPS
//////////////////////////////////////////////////
function Ships() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.swapi.tech/api/starships')
      .then(res => res.json())
      .then(json => setData(json.results || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Loading ships..." />;

  return (
    <>
      <Text style={styles.title}>Ships</Text>

      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView>
        {data
          .filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map(item => (
            <Item key={item.uid} text={item.name} />
          ))}
      </ScrollView>
    </>
  );
}

//////////////////////////////////////////////////
// DETAILS
//////////////////////////////////////////////////
function PlanetDetails({ route }) {
  const { planet } = route.params;

  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/planets/${planet.uid}`)
      .then(res => res.json())
      .then(json => setDetails(json.result.properties))
      .catch(() => setDetails(null));
  }, []);

  if (!details) return <Loader text="Loading details..." />;

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={styles.title}>{details.name}</Text>

      <Text style={styles.detail}>Climate: {details.climate}</Text>
      <Text style={styles.detail}>Population: {details.population}</Text>
      <Text style={styles.detail}>Terrain: {details.terrain}</Text>
      <Text style={styles.detail}>Gravity: {details.gravity}</Text>
      <Text style={styles.detail}>Diameter: {details.diameter}</Text>
    </SafeAreaView>
  );
}

//////////////////////////////////////////////////
// ITEM
//////////////////////////////////////////////////
function Item({ text }) {
  return (
    <Animated.View entering={SlideInLeft.duration(500)}>
      <View style={styles.item}>
        <Text style={styles.itemText}>{text}</Text>
      </View>
    </Animated.View>
  );
}

//////////////////////////////////////////////////
// LOADER
//////////////////////////////////////////////////
function Loader({ text }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" />
      <Text>{text}</Text>
    </View>
  );
}

//////////////////////////////////////////////////
// STYLES
//////////////////////////////////////////////////
const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 10
  },

  button: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5
  },

  buttonText: {
    color: '#fff'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    margin: 10
  },

  input: {
    borderWidth: 1,
    margin: 10,
    padding: 10,
    borderRadius: 5
  },

  item: {
    backgroundColor: '#eee',
    padding: 15,
    margin: 8,
    borderRadius: 5
  },

  itemText: {
    fontSize: 18
  },

  detail: {
    fontSize: 16,
    marginVertical: 5
  },

  swipeButton: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    margin: 8,
    borderRadius: 5
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});