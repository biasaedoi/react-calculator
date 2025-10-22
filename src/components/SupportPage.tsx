import React, { useState } from "react";
import '../styles/SupportPage.css';

const SupportPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    topic: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const isFormValid =
    formData.firstName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.topic !== "";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleTopicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prevData) => ({
      ...prevData,
      topic: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError(true);
      return;
    }
    setError(false);
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const randomTicket = Math.floor(1000 + Math.random() * 9000);
      setTicketNumber(randomTicket.toString());
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <div className="support-page">
      <h1>Support Ticket Form</h1>
      <hr className="divider" />

      {isSubmitted ? (
        <div className="success-message">
          <p>
            Thank you for sending us your report, we will track the problem now.
          </p>
          <p>
            <span className="ticket-label">ticket number:</span>{" "}
            <span className="ticket-number">{ticketNumber}</span>
          </p>
        </div>
      ) : (
        <form className="support-form" onSubmit={handleSubmit}>
          <div className="form-left">
            <div className="form-group">
              <label>
                Name <span className="required">*</span>
              </label>
              <div className="name-inputs">
                <div className="input-container">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                  <span className="input-label">First</span>
                </div>
                <div className="input-container">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                  <span className="input-label">Last</span>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className={formData.email ? "focused" : ""}
              />
            </div>

            <label>
              Topic <span className="required">*</span>
            </label>
            <div className="input-group">
              <p>What can we help you with today?</p>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="topic"
                    value="general"
                    checked={formData.topic === "general"}
                    onChange={handleTopicChange}
                  />
                  General
                </label>
                <label>
                  <input
                    type="radio"
                    name="topic"
                    value="bug"
                    checked={formData.topic === "bug"}
                    onChange={handleTopicChange}
                  />
                  Bug
                </label>
              </div>
            </div>
          </div>

          <div className="form-right">
            <div className="form-group-desc">
              <label className="description-label">
                Description <span className="optional">optional</span>
              </label>
              <textarea
                name="description"
                placeholder="Description Report"
                value={formData.description}
                onChange={handleInputChange}
                className="description-textarea"
              />
            </div>



            <div className="button-container-right">
              <button
                type="submit"
                className={`submit-button ${
                  !isFormValid || isSubmitting ? "disabled" : ""
                }`}
                disabled={!isFormValid || isSubmitting}
              >
                {isSubmitting ? "Sending..." : "SEND"}
              </button>
            </div>
          </div>
        </form>
      )}
      {error && (
        <p className="error-message">Please fill in all required fields.</p>
      )}
    </div>
  );
};

export default SupportPage;
