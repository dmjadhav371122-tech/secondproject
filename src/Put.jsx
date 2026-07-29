import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import axios from 'axios';

const Put = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    ListData();
  }, []);

  const ListData = async () => {
    try {

      // for single data
      // const response = await axios.get(
      //   "https://firestore.googleapis.com/v1/projects/data1-71e76/databases/(default)/documents/students/2kxMkIy0uR1qVAO87lUI"
      // );
      

      // for all data
      const response = await axios.get(
        "https://firestore.googleapis.com/v1/projects/data1-71e76/databases/(default)/documents/students"
      );

      console.log(response.data);

      // Store single document as an array
      // setData([response.data]);

      // Store all data as array
      setData(response.data.documents)

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={{textAlign: 'center', marginVertical: 20, fontSize: 18 }}>Student List</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator = {false}
        renderItem={({ item }) => (

          <View style={styles.card}>


            {/* For single data */}
            {/* <Text style={styles.text}>
              Name : {item.fields.name.stringValue}
            </Text>

            <Text style={styles.text}>
              Age : {item.fields.age.integerValue}
            </Text> */}



            {/* for All data */}
            <Text style={styles.text}>
              Name : {item.fields?.name?.stringValue}
            </Text>

            <Text style={styles.text}>
              Age : {item.fields?.age?.integerValue}
            </Text>

          </View>

        )}
      />

    </View>
  );
};

export default Put;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  text: {
    fontSize: 18,
    marginBottom: 5,
  },
});