import DashboardError from "@/features/dashboard/components/ErrorState";
import { useDashboard } from "@/features/dashboard/hooks/useDashboard";
// import DashboardSkeleton from "@/features/dashboard/components/DashboardSkeleton";
import DashboardContent from "@/features/dashboard/components/DashbaordContent";
import { useRouter } from "expo-router";
import { Platform } from "react-native";

export default function DashboardScreen() {
    const {
        data,
        loading,
        error,
        refetch,
    } = useDashboard();
    const router = useRouter();

    if (loading) {
        // if (Platform.OS === 'web') {
            return null; // or a simple loading spinner
        // }

        // return <DashboardSkeleton />;
    }

    if (error) {
        return (
            <DashboardError
                onRetry={refetch}
            />
        );
    }
    if (!data) {
        return null;
    }
    return (
        <DashboardContent
            data={data}
            onStartSession={() => router.push('/focus')}
        />
    );
}