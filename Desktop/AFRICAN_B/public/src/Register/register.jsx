import React from "react"

function Register() {
    return (
        <section class="register">
            <div class="register-container">
                <h2>Join Our Faithful Family</h2>
                <p>Fill in your details below to register with AFRICAN KENYA SABCRYNNSK OF SOI PRAYING AND HEALING CHURCH. We're excited to welcome you!</p>

                <form action="/register" method="POST" class="register-form">
                    <label for="name">Full Name:</label>
                    <input type="text" id="name" name="name" placeholder="Your full name" required />

                    <label for="number">Phone number:</label>
                    <input type="number" id="phone_number" name="number" placeholder="example:0712345678" required />

                    <label for="branch">Select Your Branch:</label>
                    <select id="branch" name="branch" required>
                        <option value="">-- Choose a Branch --</option>
                        <option value="Headquarters">Nairobi</option>
                        <option value="Sayoni">Sayoni</option>
                        <option value="Uganda">Uganda</option>
                        <option value="Tanzania">Tanzania</option>
                    </select>

                    <button type="submit">Complete Registration</button>
                </form>
            </div>
        </section>
    )
}