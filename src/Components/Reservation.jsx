function Reservation() {
  const handleBooking = (e) => {
    e.preventDefault();

    alert("Your table reservation request has been submitted!");

    e.target.reset();
  };

  return (
    <section className="reservation-section">
      <div className="reservation-image">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
          alt="Restaurant table"
        />
      </div>

      <div className="reservation-form">
        <h3 className="subtitle">Reservation</h3>

        <h1>Book Your Table</h1>

        <form onSubmit={handleBooking}>
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="tel" placeholder="Phone Number" required />

          <input type="date" required />

          <input type="time" required />

          <select required defaultValue="">
            <option value="" disabled>
              Select Guests
            </option>
            <option>1 Person</option>
            <option>2 Persons</option>
            <option>4 Persons</option>
            <option>6 Persons</option>
          </select>

          <button type="submit" className="main-btn">
            Book Now
          </button>
        </form>
      </div>
    </section>
  );
}

export default Reservation;
