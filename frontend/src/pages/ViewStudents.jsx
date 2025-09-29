import axios from "axios"
import { useEffect, useState } from "react"
import { FaUserGraduate, FaSearch } from "react-icons/fa"
import { FaArrowRightFromBracket } from "react-icons/fa6";
import Close from "../components/Close"
import '../Style/ViewStudent.css'
import { useNavigate } from "react-router-dom";
function ViewStudents() {
    const [studentlist, setStudentlist] = useState([])
    const [searchTerm, setSearchTerm] = useState("")
    const navigate = useNavigate();
    useEffect(() => {
        GetStudentDetails();
    }, [])

    const GetStudentDetails = async () => {
        const Response = await axios.get('http://localhost:3000/students/viewstudent', {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        if (Response.data) {
            setStudentlist(Response.data)

        } else {
            console.log("no data found please contact your administrator");
        }
    }

    const filteredStudents = studentlist.filter(student =>
        student.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.RollNo.toLowerCase().includes(searchTerm.toLowerCase())

    )

    return (
        <div className="table-container">
                            <div className="table-header-close-btn"> <Close /></div>
            <div className="table-header">
                <div className="table-header-title"><FaUserGraduate /> Student Records</div>
                <div className="table-header-actions">
                    <div className="search-box">
                        <div className="search-icon">
                            <FaSearch />
                            <input
                                type="text"
                                placeholder="Search by name or roll number..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Roll No</th>
                            <th>Semester</th>
                            <th>Branch</th>
                            <th>Contact</th>
                            <th>More..</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map((student, index) => (
                            <tr key={student.RollNo} style={{ animationDelay: `${index * 0.1}s` }}>
                                <td>{student.Name}</td>
                                <td>{student.RollNo}</td>
                                <td>{student.Semester}</td>
                                <td>{student.Branch}</td>
                                <td>{student.Contact}</td>
                                <td>
                                    <button>
                                        <FaArrowRightFromBracket
                                            className="more-btn"
                                            onClick={() => navigate(`/studentdetails/${student.RollNo}`)} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ViewStudents