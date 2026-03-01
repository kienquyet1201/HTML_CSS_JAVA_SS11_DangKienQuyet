let students = [];
const Id = (id) => students.find(s => s.id === id);
const createStudent = () => {
    const id = Number(prompt("Nhập ID:"));
    const name = prompt("Nhập Tên:");
    const age = Number(prompt("Nhập Tuổi:"));
    const gpa = Number(prompt("Nhập GPA:"));
    const status = prompt("Nhập Trạng thái (active/inactive):");
    students = [...students, { id, name, age, gpa, status }];
    alert("Thêm sinh viên thành công!");
};
const readAllStudents = () => {
    console.table(students);
};
const filterScholarship = () => {
    const hocbong = students.filter(s => s.gpa > 8.0);
    console.log("Danh sách học bổng (GPA > 8.0):", hocbong);
};
const updateProfile = () => {
    const id = Number(prompt("Nhập ID sinh viên cần cập nhật:"));
    if (!Id(id)) {
        alert("Không tìm thấy sinh viên!");
        return;
    }
    const newName = prompt("Tên mới:");
    const newGpa = Number(prompt("GPA mới:"));
    students = students.map(s => s.id === id ? { ...s, name: newName, gpa: newGpa } : s);
    alert("Cập nhật thành công!");
};

const deleteRecord = () => {
    const id = Number(prompt("Nhập ID cần xóa:"));
    students = students.filter(s => s.id !== id);
    alert("Đã xóa bản ghi!");
};

const verifyCompliance = () => {
    const check = students.some(s => s.age < 18);
    const all = students.every(s => s.status === 'active');
    
    alert(`Có sinh viên < 18 tuổi: ${check}\nTất cả đều active: ${all}`);
};

const calculateStats = () => {
    if (students.length === 0) return alert("Danh sách trống!");
    
    const GPA = students.reduce((acc, curr) => acc + curr.gpa, 0);
    const sum = GPA / students.length;
    
    alert(`Điểm trung bình toàn khóa: ${sum.toFixed(2)}`);
};

const normalizeData = () => {
    const chuanhoa = students.map(s => ({ ...s, name: s.name.toUpperCase() }));
    console.log("Dữ liệu đã chuẩn hóa (Hoa):", chuanhoa);
};--
function runMenu() {
    let active = true;
    while (active) {
        const choice = prompt(`--- STUDENT MANAGEMENT SYSTEM ---\n
        1. Create Student\n
        2. Read All\n
        3. Filter Scholarship\n
        4. Update Profile\n
        5. Delete Record\n
        6. Compliance Verify\n
        7. Academic Stats\n
        8. Normalize Data\n
        0. Exit`);
        switch (choice) {
            case "1": createStudent(); break;
            case "2": readAllStudents(); break;
            case "3": filterScholarship(); break;
            case "4": updateProfile(); break;
            case "5": deleteRecord(); break;
            case "6": verifyCompliance(); break;
            case "7": calculateStats(); break;
            case "8": normalizeData(); break;
            case "0": active = false; break;
            default: alert("Lựa chọn không hợp lệ!");
        }
    }
}
runMenu();