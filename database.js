// database.js

export function fetchStudents(callback) {

  setTimeout(() => {

    const data = [
      {
        id: 1,
        name: "Yağmur",
        courses: [
          { courseId: 101, grade: 90 },
          { courseId: 102, grade: 85 }
        ]
      },
      {
        id: 2,
        name: "Büşra",
        courses: [
          { courseId: 101, grade: 70 },
          { courseId: 102, grade: 95 }
        ]
      },
      {
        id: 3,
        name: "Zeynep",
        courses: [
          { courseId: 101, grade: 60 },
          { courseId: 102, grade: 55 }
        ]
      }
    ];

    callback(data);

  }, 2000);
}
