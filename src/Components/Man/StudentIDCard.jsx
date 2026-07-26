import UniversityLogo from "./UniversityLogo";
import StudentPhoto from "./StudentPhoto";
import StudentName from "./StudentName";
import EnrollmentNo from "./EnrollmentNo";
import CollegeInfo from "./CollegeInfo";
import CourseInfo from "./CourseInfo";
import BloodGroup from "./BloodGroup";
import MobileInfo from "./MobileInfo";
import ValidityInfo from "./ValidityInfo";
import BarcodeSection from "./BarcodeSection";

const StudentIDCard = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="flex bg-white rounded-2xl shadow-xl overflow-hidden border w-[420px]">

        {/* Left Side */}
        <div className="bg-red-700 w-16 flex justify-center items-center">
          <h1
            className="text-white text-3xl font-bold"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            STUDENT
          </h1>
        </div>

        {/* Right Side */}
        <div className="flex-1 p-5">

          <UniversityLogo />

          

          <StudentPhoto />

          <StudentName name="CHAUDHARY MAN RAMESHBHAI" />

          <EnrollmentNo enrollmentNo="24032211013" />

          <CollegeInfo college="AMPICS" />

          <CourseInfo course="BCA (Hons.)" />

          <BloodGroup bloodGroup="O+" />

          <MobileInfo mobile="9876543210" />

          <ValidityInfo validity="2024 - 2028" />

          <BarcodeSection />

        </div>
      </div>
    </div>
  );
};

export default StudentIDCard;