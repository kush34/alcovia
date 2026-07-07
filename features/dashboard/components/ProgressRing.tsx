import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { Colors } from "@/constants/Colors";


interface ProgressRingProps {
  completedToday: number;
  dailyGoal:number;
}

export default function ProgressRing({
  completedToday,
  dailyGoal
}: ProgressRingProps) {
  const radius = 40;
  const stroke = 7;
  const circumference = 2 * Math.PI * radius;

  return (
    <Svg width={72} height={72} viewBox="0 0 100 100">
      <Circle
        cx="50"
        cy="50"
        r={radius}
        stroke={Colors.border}
        strokeWidth={stroke}
        fill="none"
      />

      <Circle
        cx="50"
        cy="50"
        r={radius}
        stroke={Colors.primary}
        strokeWidth={stroke}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${circumference * completedToday} ${circumference}`}
        rotation="-90"
        origin="50,50"
      />

      <SvgText
        x="38"
        y="46"
        textAnchor="middle"
        fontSize="18"
        fontWeight="800"
        fill={Colors.text}
      >
        {completedToday}/ {dailyGoal}
      </SvgText>

      <SvgText
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="10"
        fill={Colors.textSecondary}
      >
        sessions
      </SvgText>
    </Svg>
  );
}
