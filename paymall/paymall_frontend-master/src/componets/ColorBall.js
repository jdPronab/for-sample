import React, { Fragment } from 'react';
import {View, StyleSheet} from 'react-native';

const ColorBall = ({color}) => {
    const showBall = (color) => {
        return (
            <Fragment>
                {
                    color.includes("+") && color.includes("red") ? 
                    <Fragment>
                        <View style={[{backgroundColor: 'red'}, styles.circle]}>
                        </View>
                        <View style={[{backgroundColor: 'violet'}, styles.circle]}>
                        </View>
                    </Fragment>
                    :
                    <Fragment>
                        <View style={[{backgroundColor: 'green'}, styles.circle]}>
                        </View>
                        <View style={[{backgroundColor: 'violet'}, styles.circle]}>
                        </View>
                    </Fragment>
                }
            </Fragment>
        )
    }
    return (
        <View style={{flexDirection: 'row'}}>
            {
                color.includes("+") ? 
                showBall(color)
                :
                <View style={[{backgroundColor: color}, styles.circle]}>
                </View>
            }
        </View>
        
    );
}

const styles = StyleSheet.create({
    circle: {
        width: 10,
        height: 10,
        borderRadius: 50,
    }
})

export default ColorBall;
