import React, {useState} from "react";
import { Link } from "react-router-dom";


export default function Home() {
    const[pickups] = useState([
        {id: 1, location: "Surulere, Lagos", status: "pending", type: "Standard Bin", date: "Today"},
        {id: 2, location: "Iyana Ipaja, Lagos", status: "pending", type: "Bulky Waste", date: "Tomorrow"},
        {id: 3, location: "Victoria Island, Lagos", status: "scheduled", type: "Recyclable Waste", date: "Next Week"},
    ]);

    return (
        <div className="home-container">
            <h1>Waste Management Dashboard</h1>
            <p>Manage and request waste pickups efficiently.</p>

            <div className="actions">
                <Link to="/request" className="btn btn-primary">+ Request Pickup</Link>
            </div>

            <h2>Recent Pickups</h2>
            <div className="grid">
                {pickups.map(pickup => (
                    <div key={pickup.id} className="card">
                        <h3>{pickup.location}</h3>
                        <p><strong>Type:</strong> {pickup.type}</p>
                        <p><strong>Date:</strong> {pickup.date}</p>
                        <p><strong>Status:</strong> <span className={`badge ${pickup.status.toLocaleLowerCase()}`}>{pickup.status}</span></p>

                    </div>
                ))}
            </div>
        </div>
    );
}