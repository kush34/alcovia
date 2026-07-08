import Timer from '@/features/timer/screen/Timer'
import React from 'react'
import { View } from 'react-native'

const TimerScreen = () => {
    return (
        <View style={{marginTop:40,padding:20}}>
            <Timer studentId='stu_01' />
        </View>
    )
}

export default TimerScreen