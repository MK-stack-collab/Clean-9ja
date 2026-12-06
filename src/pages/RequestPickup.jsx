import React, {useState} from "react";

export default function RequestPickup() {
    const [address, setAddress] = useState("");
    const [wasteType, setWasteType] = useState("Standard Bin");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setsubmitted(true);
    };

    return (
        <div className="page-container">
            <h1>Request a Waste Pickup</h1>
            {submitted ? (
                <div className="confirmation">
                    <h3>Your pickup request has been submitted successfully!</h3>
                    <p>A dispatch team will arive at <strong>{address}</strong> shortly.</p>
                   < button onClick={() => setSubmitted(false)} className="btn btn-secondary">Request Another Pickup</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="address">Address:</label>
                        <input
                            type="text"
                            id="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="wasteType">Waste Type:</label>
                        <select
                            id="wasteType"
                            value={wasteType}
                            onChange={(e) => setWasteType(e.target.value)}
                        >
                            <option value="Standard Bin">Standard Bin</option>
                            <option value="Bulky Waste">Bulky Waste</option>
                            <option value="Recyclable Waste">Recyclable Waste</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Request Pickup
                    </button>
                </form>
            )}
        </div>
    );
}