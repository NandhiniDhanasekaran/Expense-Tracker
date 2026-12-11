import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SummaryCards from "../Components/SummaryCards";

function Home() {

const [expenses, setExpenses] = useState([]);
const [error, setError] = useState("");
const [loading, setLoading] = useState(true);

const navigate = useNavigate();

useEffect(() => {

    const API_URL = import.meta.env.VITE_API_URL;

    console.log("API URL:", API_URL);

    if (!API_URL) {
        setError("API URL is not configured.");
        setLoading(false);
        return;
    }

    axios.get(`${API_URL}/api/expenses`)

        .then((response) => {

            console.log("API Response:", response.data);
            console.log("Number of expenses:", response.data.length);

            setExpenses(response.data);

            setError("");

        })

        .catch((error) => {

            console.error("API Error:", error);

            console.error(
                "Error response:",
                error.response?.data
            );

            setError(
                error.response?.data?.message ||
                error.message ||
                "Unable to load expenses."
            );

        })

        .finally(() => {

            setLoading(false);

        });

}, []);

return (

    <div className="container mt-4">

        <h2 className="text-center mb-4">
            Expense Tracker
        </h2>

        {/* Loading Message */}

        {loading && (
            <div className="alert alert-info">
                Loading expenses...
            </div>
        )}

        {/* Error Message */}

        {error && (
            <div className="alert alert-danger">
                Unable to load expenses: {error}
            </div>
        )}

        {/* Dashboard Cards */}

        <SummaryCards expenses={expenses} />

        {/* Expense List Heading */}

        <div className="d-flex justify-content-between align-items-center mt-4">

            <h3>
                Expense List
            </h3>

            <button
                className="btn btn-primary"
                onClick={() => navigate("/create")}
            >
                + Add Expense
            </button>

        </div>

        <br />

        {/* Expense Table */}

        <table className="table table-striped table-hover shadow">

            <thead className="table-dark">

                <tr>

                    <th>Title</th>

                    <th>Amount</th>

                    <th>Description</th>

                    <th>Date</th>

                    <th>Category</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                {!loading && !error && expenses.length === 0 && (

                    <tr>
                        <td colSpan="6" className="text-center">
                            No expenses found.
                        </td>
                    </tr>

                )}

                {[...expenses]
                    .sort((a, b) => b.id - a.id)
                    .map((expense) => (

                        <tr key={expense.id}>

                            <td>
                                {expense.title}
                            </td>

                            <td>
                                ${expense.amount}
                            </td>

                            <td>
                                {expense.description}
                            </td>

                            <td>
                                {expense.date}
                            </td>

                            <td>
                                {expense.category}
                            </td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() =>
                                        navigate(`/edit/${expense.id}`)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        navigate(`/delete/${expense.id}`)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

            </tbody>

        </table>

    </div>

);

}

export default Home;