import React from "react";
import "./App.css";

function App() {
  const students = [
    { id: 1, name: "Ravi Kumar", class: "10-A", fees: "₹5000", status: "Paid" },
    { id: 2, name: "Anjali Sharma", class: "9-B", fees: "₹4800", status: "Pending" },
    { id: 3, name: "Karan Patel", class: "10-B", fees: "₹5000", status: "Paid" },
    { id: 4, name: "Priya Singh", class: "8-C", fees: "₹4600", status: "Pending" },
  ];

  const paymentGateway = {
    name: "RazorPay",
    status: "Active",
  };

  return (
    <div className= "dashboard" >
    <h1>🏫 School Management Dashboard </h1>

      < div className = "gateway" >
        <h3>Payment Gateway: { paymentGateway.name } </h3>
          < p
  className = {
    paymentGateway.status === "Active" ? "active" : "inactive"
  }
    >
    Status: { paymentGateway.status }
  </p>
    </div>

    < table >
    <thead>
    <tr>
    <th>ID </th>
    < th > Student Name </th>
      < th > Class </th>
      < th > Fees </th>
      < th > Payment Status </th>
        </tr>
        </thead>
        <tbody>
  {
    students.map((student) => (
      <tr key= { student.id } >
      <td>{ student.id } </td>
      < td > { student.name } </td>
      < td > { student.class } </td>
      < td > { student.fees } </td>
      < td className = { student.status === "Paid" ? "paid" : "pending" } >
      { student.status }
      </td>
      </tr>
    ))
  }
  </tbody>
    </table>
    </div>
  );
}

export default App;
body {
  font-family: "Poppins", sans-serif;
  background-color: #f2f7ff;
  margin: 0;
  padding: 0;
}

.dashboard {
  text-align: center;
  padding: 20px;
}

h1 {
  color: #2c3e50;
}

.gateway {
  background-color: #eaf4ff;
  padding: 10px;
  border-radius: 10px;
  width: 50%;
  margin: 10px auto;
}

.active {
  color: green;
  font-weight: bold;
}

.inactive {
  color: red;
  font-weight: bold;
}

table {
  width: 80%;
  margin: 20px auto;
  border-collapse: collapse;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

th,
td {
  border: 1px solid #ddd;
  padding: 12px;
}

th {
  background-color: #3498db;
  color: white;
}

td.paid {
  color: green;
  font-weight: bold;
}

td.pending {
  color: red;
  font-weight: bold;
}

tr:nth-child(even) {
  background-color: #f9f9f9;
}