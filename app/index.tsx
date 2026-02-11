import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function App() {
  return (
    //<SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        
        {/* Profile Utama */}
        <View style={styles.mainProfile}>
          <Image
            source={require('../assets/images/teman1.jpg')}
            style={styles.mainImage}
          />
          <Text style={styles.mainName}>Meylani Alfatikha</Text>
          <Text style={styles.mainNIM}>00000098358</Text>
        </View>

        {/* Teman 2 */}
        <View style={styles.friendProfile}>
          <Image
            source={require('../assets/images/teman2.jpg')}
            style={styles.friendImage}
          />
          <Text style={styles.friendName}>mey</Text>
          <Text style={styles.friendEmail}>teman2@example.com</Text>
        </View>

        {/* Teman 3 */}
        <View style={styles.friendProfile}>
          <Image
            source={require('../assets/images/teman3.jpg')}
            style={styles.friendImage}
          />
          <Text style={styles.friendName}>cevin</Text>
          <Text style={styles.friendEmail}>teman3@example.com</Text>
        </View>

        {/* Teman 4 */}
        <View style={styles.friendProfile}>
          <Image
            source={require('../assets/images/teman4.jpg')}
            style={styles.friendImage}
          />
          <Text style={styles.friendName}>catline</Text>
          <Text style={styles.friendEmail}>teman4@example.com</Text>
        </View>

        {/* Teman 5 */}
        <View style={styles.friendProfile}>
          <Image
            source={require('../assets/images/teman5.jpg')}
            style={styles.friendImage}
          />
          <Text style={styles.friendName}>geraldy</Text>
          <Text style={styles.friendEmail}>teman5@example.com</Text>
        </View>

      </ScrollView>
    //</SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  mainProfile: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  mainImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
  },
  mainName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  mainNIM: {
    fontSize: 16,
    color: '#666',
  },
  friendProfile: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  friendImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  friendName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  friendEmail: {
    fontSize: 14,
    color: '#666',
  },
});