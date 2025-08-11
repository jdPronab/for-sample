import React, {Component, useEffect, useState, Fragment} from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  SafeAreaView,
  LayoutAnimation,
  StyleSheet,
  View,
  Text,
  ScrollView,
  UIManager,
  TouchableOpacity,
  Platform,
} from 'react-native';


const ExpandableComponent = ({item, onClickFunction, navigation, callback}) => {
  //Custom Component for the Expandable List
  const [layoutHeight, setLayoutHeight] = useState(0);

  useEffect(() => {
    if (item.isExpanded) {
      setLayoutHeight(null);
    } else {
      setLayoutHeight(0);
    }
  }, [item.isExpanded]);

  return (
    <Fragment>
      {/*Header of the Expandable List Item*/}
      <View style={styles.item}>
        <View style={styles.itemContent}>
          <MaterialCommunityIcons 
              name={item.icon}
              color="#000"
              size= {24} />
          <TouchableOpacity
              activeOpacity={0.8}
              onPress={item.subcategory == null ? () => {callback(item.category_name)} : onClickFunction}
              style={styles.header}>
              <Text style={styles.headerText}>
                  {item.category_name}
              </Text>
          </TouchableOpacity>
        </View>
        <MaterialCommunityIcons 
            name={item.isExpanded ? 'chevron-up' : 'chevron-down'}
            color="#000"
            size= {24} />
      </View>
      
      <View
        style={{
          height: layoutHeight,
          overflow: 'hidden',
        }}>
        {/*Content under the header of the Expandable List Item*/}
        {item.subcategory != null ? item.subcategory.map((item, key) => (
          <TouchableOpacity
            key={key}
            style={styles.content}
            onPress={
              () => navigation.navigate(item.gotoScreen)
          }>
            <Text style={styles.text}>
              {item.val}
            </Text>
            <View style={styles.separator} />
          </TouchableOpacity>
        )) : ''}
      </View>
      </Fragment>
  );
};

const ExpandableList = ({content, navigation, callback}) => {
    const [listDataSource, setListDataSource] = useState(content);

    const updateLayout = (index) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        const array = [...listDataSource];

        array.map((value, placeindex) =>
            placeindex === index
                ? (array[placeindex]['isExpanded'] =
                    !array[placeindex]['isExpanded'])
                : (array[placeindex]['isExpanded'] = false),
        );
        setListDataSource(array);
    };

    return(
      <View style={styles.container}>
        {listDataSource.map((item, key) => (
            <ExpandableComponent
            key={item.category_name}
            onClickFunction={() => {
                updateLayout(key);
            }}
            item={item}
            navigation={navigation}
            callback={callback}
            />
        ))}
      </View>
    );
}

export default ExpandableList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },

  titleText: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
  },

  header: {
    flex: 1,
    // backgroundColor: '#F5FCFF',
    padding: 20,
  },
  headerText: {
    // paddingLeft: 4,
    // fontSize: 16,
    // fontWeight: '500',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#808080',
    width: '95%',
    marginLeft: 16,
    marginRight: 16,
  },
  text: {
    fontSize: 16,
    // color: '#606070',
    padding: 10,
  },
  content: {
    paddingLeft: 10,
    paddingRight: 10,
    // backgroundColor: '#fff',
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
});