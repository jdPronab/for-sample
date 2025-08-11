import React, {useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const HomeScreen = ({route}) => {
  const data = [
    {
      id: 1,
      title: 'Saguaro',
      count: 4999,
      image: 'https://images.unsplash.com/photo-1688572708235-924eb62cc9a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
    },
    {
      id: 2,
      title: 'Ferocactus',
      count: 7899,
      image: 'https://images.unsplash.com/photo-1501613051699-fecc2656410c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 3,
      title: 'Gymocalcium',
      count: 9999,
      image: 'https://images.unsplash.com/photo-1613276017249-0ae1c22709c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 4,
      title: 'Echinocactus',
      count: 2999,
      image: 'https://images.unsplash.com/photo-1594184752380-ca696a9f386d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 5,
      title: 'Lophocereus',
      count: 149999,
      image: 'https://images.unsplash.com/photo-1517024785852-498ab0c02de5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 6,
      title: 'Pilosocereus',
      count: 8999,
      image: 'https://images.unsplash.com/photo-1592137521266-5e2f1354c16e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 7,
      title: 'San Pedro',
      count: 43799,
      image: 'https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 8,
      title: 'San Pedro',
      count: 3999,
      image: 'https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    },
    // {
    //   id: 9,
    //   title: 'San Pedro',
    //   count: 4,
    //   image: 'https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    // },
    // {
    //   id: 9,
    //   title: 'San Pedro',
    //   count: 4,
    //   image: 'https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=500&q=60',
    // },
  ]

  const [results, setResults] = useState(data)

  // image: 'https://bootdey.com/image/400x200/FA8072/000000',
  return (
      <View style={styles.container}>
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={results}
          horizontal={false}
          numColumns={2}
          keyExtractor={item => {
            return item.id
          }}
          ItemSeparatorComponent={() => {
            return <View style={styles.separator} />
          }}
          renderItem={post => {
            const item = post.item
            return (
              <TouchableOpacity style={styles.card}>
                <View style={styles.imageContainer}>
                  <Image style={styles.cardImage} source={{ uri: item.image }} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.title}>{item.title}</Text>
                  {/* <Text style={styles.count}>({item.count} Photos)</Text> */}
                  <View>
                    <Text style={styles.count}>Price: ₹{item.count} </Text>
                  </View>
                </View>
                
              </TouchableOpacity>
            )
          }}
        />
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
  list: {
    paddingHorizontal: 10,
  },
  listContainer: {
    alignItems: 'center',
  },
  separator: {
    marginTop: 10,
  },
  /******** card **************/
  card: {
    marginVertical: 8,
    backgroundColor: 'white',
    flexBasis: '45%',
    marginHorizontal: 10,
  },
  cardContent: {
    paddingVertical: 17,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  cardImage: {
    // flex: 1,
    height: 150,
    width: null,
  },
  imageContainer: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,

    elevation: 9,
  },
  /******** card components **************/
  title: {
    fontSize: 14,
    // flex: 1,
    color: '#778899',
  },
  count: {
    fontSize: 12,
    // flex: 1,
    color: '#B0C4DE',
    fontWeight: 'bold',
  },
})

export default HomeScreen
