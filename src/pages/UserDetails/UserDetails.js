import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUsers } from "../../services/api";
import "./UserDetails.css";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const users = await getUsers();
        const found = users.find((u) => u.id === Number(id));
        setUser(found);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser();
  }, [id]);

  if (!user) return <p className="loading">Loading...</p>;

  return (
    <div className="user-details-container">
      <h1 className="user-name">{user.name}</h1>

      <section className="user-details-section">
        <h2 className="section-title">Basic Information</h2>
        <ul className="details-list">
          <li><strong>User ID:</strong> {user.id}</li>
          <li><strong>Username:</strong> {user.username}</li>
          <li><strong>Email:</strong> {user.email}</li>
          <li><strong>Phone:</strong> {user.phone}</li>
          <li><strong>Website:</strong> {user.website}</li>
        </ul>
      </section>

      <section className="user-details-section">
        <h2 className="section-title">Company</h2>
        <ul className="details-list">
          <li><strong>Name:</strong> {user.company.name}</li>
          <li><strong>Catch Phrase:</strong> {user.company.catchPhrase}</li>
          <li><strong>Business:</strong> {user.company.bs}</li>
        </ul>
      </section>


      <section className="user-details-section">
        <h2 className="section-title">Address</h2>
        <ul className="details-list">
          <li><strong>Street:</strong> {user.address.street}</li>
          <li><strong>Suite:</strong> {user.address.suite}</li>
          <li><strong>City:</strong> {user.address.city}</li>
          <li><strong>Zipcode:</strong> {user.address.zipcode}</li>
        </ul>
      </section>

      <section className="user-details-section">
        <h3 className="section-title">Geo Location</h3>
        <ul className="details-list">
          <li><strong>Latitude:</strong> {user.address.geo.lat}</li>
          <li><strong>Longitude:</strong> {user.address.geo.lng}</li>
        </ul>
      </section>
        <button className="back-button" onClick={() => window.history.back()}>Back</button>
    </div>
  );
};

export default UserDetail;