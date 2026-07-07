import { api } from "@/lib/api";

export async function fetchAchievementsApi(signal?:AbortSignal){
    const [achievementRes, studentRes] = await Promise.all([
        api.get("/students/stu_01/achievements",{signal}),
        api.get("/students/stu_01",{signal}),
    ]);

    const achievements = achievementRes.data;
    const student = studentRes.data;
    return {achievements,student};
};

