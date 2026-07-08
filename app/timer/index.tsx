import Timer from '@/features/timer/screen/Timer'
import React from 'react'
import { View,Text } from 'react-native'

const TimerScreen = () => {
    return (
        <View style={{ marginTop: 40, padding: 20 }}>
            <Timer />
        </View>
    )
}

export default TimerScreen