const Loader = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className="loader-ring">
          <div></div><div></div><div></div><div></div>
        </div>
        <p className="loader-text">Loading...</p>
      </div>
    );
  }
  return (
    <div className="loader-inline">
      <div className="loader-ring small">
        <div></div><div></div><div></div><div></div>
      </div>
    </div>
  );
};

export default Loader;