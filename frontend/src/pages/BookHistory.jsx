import axios from "axios";
import { useEffect, useState } from "react";
import { FaBook } from "react-icons/fa";
import Close from "../components/Close";
import "../Style/BookHistory.css";

function BookHistory() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
    
        try {
            const res = await axios.get("http://localhost:3000/operations/BookHistory", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token') }`
                }
            });
            setHistory(res.data.data);
        } catch (error) {
            console.error("Error fetching book history:", error);
        }
    };

    return (
        <div className="history-container">
            <div className="history-header">
                <h2><FaBook /> Book History</h2>
                <Close />
            </div>

            <div className="history-wrapper">
                <table className="history-table">
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Roll No</th>
                            <th>Book Title</th>
                            <th>Book Id</th>
                            <th>Issue Date</th>
                            <th>Return Date</th>
                            <th>Status</th>
                            <th>Fine</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item, index) => (
                            <tr key={index} className={item.Status === "Issued" ? "issued" : "returned"}>
                                <td data-label="Student Name">{item.StudentName}</td>
                                <td data-label="Roll No">{item.RollNo}</td>
                                <td data-label="Book Title">{item.BookTitle}</td>
                                <td data-label="Book Id">{item.BookId}</td>
                                <td data-label="Issue Date">{new Date(item.IssueDate).toLocaleDateString()}</td>
                                <td data-label="Return Date">{item.ReturnDate ? new Date(item.ReturnDate).toLocaleDateString() : "—"}</td>
                                <td data-label="Status">{item.Status}</td>
                                <td data-label="Fine">₹{item.Fine || 0}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
}

export default BookHistory;
