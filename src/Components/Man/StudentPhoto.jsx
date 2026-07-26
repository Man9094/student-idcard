import photo from "../../assets/manphoto.jpeg";

const StudentPhoto = () => (
  <div className="flex justify-center my-3">
    <img
      src={photo}
      alt="Student"
      className="w-32 h-36 object-cover border-2 border-red-600 rounded"
    />
  </div>
);

export default StudentPhoto;