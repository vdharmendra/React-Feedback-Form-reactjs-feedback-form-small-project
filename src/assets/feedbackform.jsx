import { useState, useEffect, useRef } from "react";
import "./style.css";

const FeedbackForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        feedback: ''
    });
    const [successMessage, setSuccessMessage] = useState('');
    const nameInputRef = useRef(null);

    useEffect(() => {
        // Focus on name input on mount
        nameInputRef.current?.focus();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const confirmMessage = `
Name: ${formData.name}
Email: ${formData.email}
Feedback: ${formData.feedback}
        `;

        const isConfirmed = window.confirm(`Please confirm your details:\n\n${confirmMessage}`);
        if (isConfirmed) {
            console.log('Submitting feedback:', formData);

            // Show success message
            setSuccessMessage("Thank you! Your feedback has been submitted successfully.");

            // Reset form
            setFormData({ name: '', email: '', feedback: '' });
            nameInputRef.current?.focus();

            // Hide message after 5 seconds
            setTimeout(() => setSuccessMessage(''), 5000);
        }
    };

    return (
        <>
            <nav>
                "We'd Love Your Feedback!"
            </nav>

            <form onSubmit={handleSubmit} className="form-submit">
                <h2>We'd Love to Hear From You!</h2>
                <p>Please share your feedback with us.</p>

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    ref={nameInputRef}
                    required
                    aria-label="Name"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-label="Email"
                />

                <textarea
                    name="feedback"
                    placeholder="Your Feedback"
                    value={formData.feedback}
                    onChange={handleChange}
                    rows="5"
                    required
                    aria-label="Feedback"
                />

                <button type="submit">Submit Feedback</button>

                {/* Success Message */}
                {successMessage && <p className="success-message">{successMessage}</p>}
            </form>
        </>
    );
}

export default FeedbackForm;