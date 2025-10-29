import User from "./User";
import UserClass from "./UserClass";

const About = () => {
  return (
    <div className="about">
      <h1>About Us</h1>
      <p>This is about us page.</p>
      <User name="Divyansh" location="Bangalore" age={20} />
      <UserClass name="Divyansh from class" location="Gurgaon" age={25} />
    </div>
  );
};
export default About;
