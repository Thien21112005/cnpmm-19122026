const courses = Object.freeze([
  Object.freeze({
    id: 1,
    courseName: 'Lập trình ReactJS từ cơ bản đến nâng cao',
    duration: 48,
    tuition: 4500000,
    description:
      'Xây dựng ứng dụng web hiện đại với React Hooks, React Router, Context API và kết nối REST API.',
    status: true,
  }),
  Object.freeze({
    id: 2,
    courseName: 'Node.js & Express Backend Thực Chiến',
    duration: 54,
    tuition: 5200000,
    description:
      'Thiết kế RESTful API, xác thực JWT, quản lý middleware, kiểm thử tự động và triển khai lên cloud.',
    status: true,
  }),
  Object.freeze({
    id: 3,
    courseName: 'React Native Xây Dựng Ứng Dụng Di Động Đa Nền Tảng',
    duration: 60,
    tuition: 6000000,
    description:
      'Phát triển ứng dụng iOS và Android bằng React Native, Expo, Navigation và tối ưu hiệu năng.',
    status: true,
  }),
  Object.freeze({
    id: 4,
    courseName: 'Cơ sở dữ liệu SQL & PostgreSQL Chuyên Sâu',
    duration: 36,
    tuition: 3800000,
    description:
      'Thiết kế lược đồ chuẩn hóa, tối ưu truy vấn, index, transaction và sao lưu phục hồi dữ liệu.',
    status: true,
  }),
  Object.freeze({
    id: 5,
    courseName: 'Docker & Triển Khai Ứng Dụng Web',
    duration: 30,
    tuition: 3500000,
    description:
      'Đóng gói ứng dụng với Dockerfile, Docker Compose, quản lý biến môi trường và deploy thực tế.',
    status: false,
  }),
  Object.freeze({
    id: 6,
    courseName: 'Python cho Phân Tích Dữ Liệu',
    duration: 45,
    tuition: 4800000,
    description:
      'Làm chủ Python, NumPy, Pandas và trực quan hóa dữ liệu phục vụ báo cáo phân tích.',
    status: true,
  }),
  Object.freeze({
    id: 7,
    courseName: 'Java Spring Boot Microservices',
    duration: 72,
    tuition: 7500000,
    description:
      'Phát triển hệ thống doanh nghiệp với Spring Boot, Spring Security, JPA và kiến trúc dịch vụ.',
    status: false,
  }),
  Object.freeze({
    id: 8,
    courseName: 'Kiểm Thử Phần Mềm Tự Động với Playwright',
    duration: 32,
    tuition: 3600000,
    description:
      'Viết kiểm thử End-to-End, kiểm thử API và tích hợp quy trình đảm bảo chất lượng phần mềm.',
    status: true,
  }),
]);

module.exports = courses;
