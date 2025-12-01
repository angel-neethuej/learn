import "./Home.css";
import pic1 from "./../images/pic1.jpeg";
import pic2 from "./../images/pic2.jpeg";
import pic4 from "./../images/pic4.jpeg";

export default function Home() {
  const profiles = [
    { name: "Axel", imageSrc: pic1 },
    { name: "Family", imageSrc: pic2 },
    { name: "Sofia", imageSrc: pic4 },
    { name: "Add profile", isAdd: true },
  ];

  return (
    <div className="app-container">
      <div className="header">
        <h2 className="screen-title">Who's watching?</h2>
        <span className="edit-button">Edit</span>
      </div>
      <div className="profile-grid">
        {profiles.map((profile) => (
          <div className="profile-card">
            {profile.isAdd ? (
              <div className="add-icon">+</div>
            ) : (
              <img
                src={profile.imageSrc}
                alt={profile.name}
                className="profile-image"
              />
            )}

            <p className="profile-name">{profile.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
