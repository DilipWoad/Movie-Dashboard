const SkeletonUI = () => {
  return (
    <div
      className="card position-relative border"
      style={{ width: "200px", height: "255px" }}
    >
      <div
        className="w-100"
        style={{
          height: "250px",
          backgroundColor: "#9ab3cc",
          borderTopLeftRadius:"5px",
          borderTopRightRadius:"5px"
        }}
      ></div>
      <div className="card-body d-flex flex-column p-3">
        <div
          className="rounded mb-2"
          style={{
            height: "19px",
            width: "80%",
            backgroundColor: "#9ab3cc",
          }}
        ></div>
        <div
          className="rounded"
          style={{
            height: "16px",
            width: "60%", 
            backgroundColor: "#9ab3cc",
          }}
        ></div>
      </div>
    </div>
  );
};

export default SkeletonUI;
