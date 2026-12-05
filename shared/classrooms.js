export const classrooms = [
  {
    id: 'teens-t2',
    roomName: 'oxinity-teens-t2',
    title: 'Teens conversation class',
    level: 'T2',
    recordDate: '03/03/2026',
    date: 'Saturday, 05 Dec 2026',
    time: '18:00–18:30',
    location: 'OWC_EN_T2_U',
    specialization: 'TEENS_2',
    student: {
      name: 'Daniel Camps',
      status: 'Present',
      feedback: [5, 5, 5, 1],
    },
    lessons: [
      { title: 'Attendance', type: 'attendance' },
      { title: 'Quick questions', type: 'questions' },
      { title: 'In The Bathroom', category: 'Vocabulary', rating: 5 },
      { title: 'The Netherlands and Teens on Social Media', category: 'Topic', rating: 5 },
      { title: 'I have been learning for months', category: 'Structure', rating: 5 },
      { title: 'Schwa-nunciation!', category: 'Vocabulary', rating: 1 },
    ],
  },
];

export function getClassroom(classId) {
  return classrooms.find((classroom) => classroom.id === classId);
}
