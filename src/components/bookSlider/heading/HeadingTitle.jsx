const HeadingTitle = ({ title }) => {
  return (
    <div style={divStyle}>
      <h2 style={hStyle}>{title}</h2>
    </div>
  );
};

const divStyle = {
  padding: ".5rem 1rem",
  width: "100%",
  background: "#ffff",
  marginBottom: ".5rem",
};
const hStyle = {
  padding: ".5rem 2rem",
  color: "#3791f7",
};
export default HeadingTitle;
