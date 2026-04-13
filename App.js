import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Button } from '@rneui/themed';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const Stack = createStackNavigator();

export default function App() {
  const [exercises, setExercises] = useState([
    {
      id: '1',
      name: 'Push Ups',
      type: 'repetition',
      count: 0,
      suggestedId: '2',
    },
    {
      id: '2',
      name: 'Plank',
      type: 'duration',
      count: 0,
      suggestedId: '3',
    },
    {
      id: '3',
      name: 'Squats',
      type: 'repetition',
      count: 0,
      suggestedId: '1',
    },
  ]);

  const incrementExercise = (id) => {
    setExercises((prevExercises) =>
      prevExercises.map((exercise) =>
        exercise.id === id
          ? { ...exercise, count: exercise.count + 1 }
          : exercise
      )
    );
  };

  const resetExercise = (id) => {
    setExercises((prevExercises) =>
      prevExercises.map((exercise) =>
        exercise.id === id
          ? { ...exercise, count: 0 }
          : exercise
      )
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => <HomeScreen {...props} exercises={exercises} />}
        </Stack.Screen>

        <Stack.Screen name="RepetitionExercise">
          {(props) => (
            <RepetitionExerciseScreen
              {...props}
              exercises={exercises}
              incrementExercise={incrementExercise}
              resetExercise={resetExercise}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="DurationExercise">
          {(props) => (
            <DurationExerciseScreen
              {...props}
              exercises={exercises}
              incrementExercise={incrementExercise}
              resetExercise={resetExercise}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function HomeScreen({ navigation, exercises }) {
  const renderItem = ({ item }) => (
   <Button
  title={item.name}
  containerStyle={styles.buttonContainer}
  buttonStyle={{ backgroundColor: '#C1E2BE', borderRadius: 15 }}   // 👈 ADD THIS LINE
  onPress={() => {
        if (item.type === 'repetition') {
          navigation.push('RepetitionExercise', { activityId: item.id });
        } else {
          navigation.push('DurationExercise', { activityId: item.id });
        }
      }}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercises</Text>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

function RepetitionExerciseScreen({
  navigation,
  route,
  exercises,
  incrementExercise,
  resetExercise,
}) {
  const { activityId } = route.params;
  const exercise = exercises.find((item) => item.id === activityId);
  const suggestedExercise = exercises.find(
    (item) => item.id === exercise.suggestedId
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.info}>Count: {exercise.count}</Text>

      <Button
        title="Increase Count"
        containerStyle={styles.buttonContainer}
        onPress={() => incrementExercise(exercise.id)}
      />

      <Button
        title="Reset Activity"
        containerStyle={styles.buttonContainer}
        onPress={() => resetExercise(exercise.id)}
      />

      <Button
        title={`Suggested: ${suggestedExercise.name}`}
        containerStyle={styles.buttonContainer}
        onPress={() => {
          if (suggestedExercise.type === 'repetition') {
            navigation.push('RepetitionExercise', {
              activityId: suggestedExercise.id,
            });
          } else {
            navigation.push('DurationExercise', {
              activityId: suggestedExercise.id,
            });
          }
        }}
      />

      <Button
        title="Home"
        containerStyle={styles.buttonContainer}
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}

function DurationExerciseScreen({
  navigation,
  route,
  exercises,
  incrementExercise,
  resetExercise,
}) {
  const { activityId } = route.params;
  const exercise = exercises.find((item) => item.id === activityId);
  const suggestedExercise = exercises.find(
    (item) => item.id === exercise.suggestedId
  );

  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        incrementExercise(exercise.id);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, exercise.id]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.info}>Seconds: {exercise.count}</Text>

      <Button
        title={isRunning ? 'Pause Timer' : 'Start Timer'}
        containerStyle={styles.buttonContainer}
        onPress={() => setIsRunning(!isRunning)}
      />

      <Button
        title="Reset Activity"
        containerStyle={styles.buttonContainer}
        onPress={() => {
          setIsRunning(false);
          resetExercise(exercise.id);
        }}
      />

      <Button
        title={`Suggested: ${suggestedExercise.name}`}
        containerStyle={styles.buttonContainer}
        onPress={() => {
          setIsRunning(false);

          if (suggestedExercise.type === 'repetition') {
            navigation.push('RepetitionExercise', {
              activityId: suggestedExercise.id,
            });
          } else {
            navigation.push('DurationExercise', {
              activityId: suggestedExercise.id,
            });
          }
        }}
      />

      <Button
        title="Home"
        containerStyle={styles.buttonContainer}
        onPress={() => {
          setIsRunning(false);
          navigation.navigate('Home');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  info: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
 buttonContainer: {
  marginVertical: 8,
  width: '70%',          // 👈 makes buttons narrower
  alignSelf: 'center',   // 👈 centers them
},
});