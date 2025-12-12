import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView } from 'react-native';

const App = () => {

  const [numbers, setNumbers] = useState({ one: 1, two: 1, three: 1 });

  const changenumber = (key) => {
    setNumbers((prev) => {
      const max = 3;
      const newClicked = prev[key] < max ? prev[key] + 1 : 1;
      const remainingValues = [1, 2, 3].filter((v) => v !== newClicked).sort((a,b)=>a-b);
      const otherKeys = Object.keys(prev).filter((k) => k !== key).sort((a, b) => prev[a] - prev[b]);

      const next = { ...prev, [key]: newClicked };
      otherKeys.forEach((k, i) => {
        next[k] = remainingValues[i];
      });

      return next;
    });
  };

  const DynamicParagraph = ({ base, section }) => {
    const value = numbers[section];
    const style =
      value === 1
        ? styles.paragraph
        : value === 2
        ? styles.paragraphred
        : styles.paragraphgreen;

    return <Text style={style}>{base} {value}</Text>;
  };

  return (

    <View>

      <Pressable onPress={() => changenumber('one')}>
        <DynamicParagraph base={"This is my first interest. this is"} section={'one'} />
      </Pressable>
      <ScrollView>
        <Pressable onPress={() => changenumber('one')}>
          <View style={styles.container}>
            <DynamicParagraph base={" Change code in the editor and watch it change on your phone! Save to get a shareable:"} section={'three'} />
          </View>
        </Pressable>
        <Pressable onPress={() => changenumber('two')}>
          <View style={styles.container2}>
            <DynamicParagraph base={" Change code in the editor and watch it change on your phone! Save to get a shareable:"} section={'three'} />
          </View>
        </Pressable>
        <Pressable onPress={() => changenumber('two')}>
          <View style={styles.container}>
            <DynamicParagraph base={" Change code in the editor and watch it change on your phone! Save to get a shareable:"} section={'three'} />
          </View>
        </Pressable>
      </ScrollView>
    </View>
  );
};


export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'red',
    padding: 8,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'blue',
    padding: 8,
  },

  paragraph: {
    margin: 24,
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'yellow',
  },
  paragraphred: {
    margin: 24,
    fontSize: 68,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'pink',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'orange',
    backgroundColor: 'pink',
  },

  paragraph2: {
    margin: 14,
    fontSize: 58,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffffff',
  }
})