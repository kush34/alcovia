import React from 'react'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'

const DashboardSkeleton = () => {
    return (
<SkeletonPlaceholder>
  <SkeletonPlaceholder.Item>
    <SkeletonPlaceholder.Item
      width={220}
      height={24}
      borderRadius={8}
    />

    <SkeletonPlaceholder.Item
      flexDirection="row"
      marginTop={24}
    >
      <SkeletonPlaceholder.Item
        width={110}
        height={120}
        borderRadius={16}
      />

      <SkeletonPlaceholder.Item
        marginLeft={12}
        width={110}
        height={120}
        borderRadius={16}
      />

      <SkeletonPlaceholder.Item
        marginLeft={12}
        width={110}
        height={120}
        borderRadius={16}
      />
    </SkeletonPlaceholder.Item>

    <SkeletonPlaceholder.Item
      marginTop={30}
      width="100%"
      height={180}
      borderRadius={20}
    />
  </SkeletonPlaceholder.Item>
</SkeletonPlaceholder>      )
}

export default DashboardSkeleton
