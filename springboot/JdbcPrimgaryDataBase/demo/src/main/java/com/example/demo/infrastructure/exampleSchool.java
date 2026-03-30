package com.example.demo.infrastructure;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

class Teacher {
    private Long id;
    private String name;
    private Department department;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }
}

class Department {
    private Long id;
    private String name;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}

class Student {
    private Long id;
    private String name;
    private List<Course> courses;

    public Student(Long id, String name) {
        this.id = id;
        this.name = name;
        this.courses = new ArrayList<>();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<Course> getCourses() {
        return courses;
    }

    public void setCourses(List<Course> courses) {
        this.courses = courses;
    }
}

class Course {
    private Long id;
    private String subject;

    public Course(Long id, String subject) {
        this.id = id;
        this.subject = subject;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }
}

class Classroom {
    private Long id;
    private String roomName;
    private List<Student> students;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRoomName() {
        return roomName;
    }

    public void setRoomName(String roomName) {
        this.roomName = roomName;
    }

    public List<Student> getStudents() {
        return students;
    }

    public void setStudents(List<Student> students) {
        this.students = students;
    }
}

// many to one
public class exampleSchool {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Teacher> getTeachers() {
        String sql = "SELECT t.id, t.name, d.id AS dept_id, d.name AS dept_name " +
                "FROM teachers t JOIN departments d ON t.dept_id = d.id";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            // 1 แถว คือ 1 ครู (ไม่ต้องยุบรวม)
            Teacher teacher = new Teacher();
            teacher.setId(rs.getLong("id"));
            teacher.setName(rs.getString("name"));

            // สร้าง Dept แปะเข้าไปเลย
            Department dept = new Department();
            dept.setId(rs.getLong("dept_id"));
            dept.setName(rs.getString("dept_name"));
            teacher.setDepartment(dept);

            return teacher;
        });
    }

    public List<Classroom> getClassroomsWithStudents() {
        String sql = "SELECT c.id, c.room_name, s.id AS std_id, s.name AS std_name " +
                "FROM classrooms c LEFT JOIN students s ON c.id = s.class_id";

        return jdbcTemplate.query(sql, rs -> {
            Map<Long, Classroom> roomMap = new LinkedHashMap<>(); // รักษาลำดับห้อง

            while (rs.next()) {
                Long roomId = rs.getLong("id");
                // Algorithm: ถ้ายังไม่มีห้องนี้ใน Map ให้สร้างใหม่
                Classroom room = roomMap.computeIfAbsent(roomId, id -> {
                    Classroom r = new Classroom();
                    r.setId(id);
                    try {
                        r.setRoomName(rs.getString("room_name"));
                    } catch (Exception e) {
                    }
                    r.setStudents(new ArrayList<>()); // เตรียม List รอนักเรียน
                    return r;
                });

                // เพิ่มนักเรียน (ถ้ามี)
                Long stdId = rs.getLong("std_id");
                if (!rs.wasNull()) {
                    Student s = new Student(stdId, rs.getString("std_name"));
                    room.getStudents().add(s);
                }
            }
            return new ArrayList<>(roomMap.values());
        });

    }

    public List<Student> getStudentsWithCourses() {
        String sql = "SELECT s.id, s.name, c.id AS course_id, c.subject " +
                "FROM students s " +
                "LEFT JOIN registrations r ON s.id = r.student_id " +
                "LEFT JOIN courses c ON r.course_id = c.id";

        return jdbcTemplate.query(sql, rs -> {
            Map<Long, Student> studentMap = new LinkedHashMap<>();

            while (rs.next()) {
                Long stdId = rs.getLong("id");
                String stdName = rs.getString("name");
                Student student = studentMap.computeIfAbsent(stdId, id -> {
                    Student s = new Student(id, stdName);
                    s.setCourses(new ArrayList<>());
                    return s;
                });

                Long courseId = rs.getLong("course_id");
                if (!rs.wasNull()) {
                    // Algorithm: เช็คว่าวิชานี้เคยถูกเพิ่มให้นักเรียนคนนี้หรือยัง (Deduplication)
                    boolean isAlreadyAdded = student.getCourses().stream()
                            .anyMatch(c -> c.getId().equals(courseId));
                    if (!isAlreadyAdded) {
                        Course course = new Course(courseId, rs.getString("subject"));
                        student.getCourses().add(course);
                    }
                }
            }
            return new ArrayList<>(studentMap.values());
        });
    }
}