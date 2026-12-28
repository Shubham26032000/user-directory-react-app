import type { User } from "../types";

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  return (
    <div className="card">
      <h3 className="card-title">{user.name}</h3>

      <div className="card-row">
        <span className="card-key">Username</span>
        <span className="card-value">{user.username}</span>
      </div>

      <div className="card-row">
        <span className="card-key">Email</span>
        <span className="card-value">{user.email}</span>
      </div>

      <div className="card-row">
        <span className="card-key">Phone</span>
        <span className="card-value">{user.phone}</span>
      </div>

      <div className="card-row">
        <span className="card-key">Website</span>
        <span className="card-value">{user.website}</span>
      </div>

      <div className="card-row">
        <span className="card-key">Company</span>
        <span className="card-value">{user.company.name}</span>
      </div>

      <div className="card-row">
        <span className="card-key">City</span>
        <span className="card-value">{user.address.city}</span>
      </div>
    </div>
  );
};

export { UserCard };
