
import { api } from '@/lib/api';

export async function getDashboard(
  signal?: AbortSignal,
) {
  const [student, sessions] = await Promise.all([
    api.get('/students/stu_01', { signal }),
    api.get('/students/stu_01/sessions', {
      signal,
      params: {
        limit: 7,
      },
    }),
  ]);
  console.log('student', student.data);
  console.log('sessions', sessions.data.data);
  return {
    student: student.data.data,
    sessions: sessions.data.data,
  };
}