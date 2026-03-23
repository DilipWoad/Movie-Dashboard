import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";
const MovieCard = ({ movie }) => {
  const renderTooltip = (props) => (
    <Tooltip className="small" id="div-tooltip" {...props}>
      {movie.title}
    </Tooltip>
  );
  return (
    <div
      className="card position-relative border"
      style={{ width: "200px", height: "auto" }}
    >
      <div
        className="position-absolute text-white fw-bold rounded"
        style={{
          top: "10px",
          right: "10px",
          background: "rgba(0,0,0,0.7)",
          padding: "4px 8px",
          zIndex: 10,
          fontSize: "0.85rem",
        }}
      >
        <i className="fas fa-star me-1" style={{ color: "#f7d30c" }}></i>
        {movie.imdb.rating}
      </div>
      <img
        src={movie.poster}
        className="w-100 text-bottom "
        style={{
          height: "250px",
          objectFit: "contain",
          objectPosition: "top",
          backgroundColor: "#f8f9fa",
        }}
        alt={"Link present but not working."}
      />
      <div className="card-body d-flex flex-column p-3">
        <OverlayTrigger
          placement="bottom" 
          delay={{ show: 250, hide: 200 }}
          overlay={renderTooltip}
        >
          <h6
            className="card-title fw-bold text-truncate mb-2"
            style={{
              display: "inline-block",  
              cursor: "pointer",
            }}
          >
            {movie?.title}
          </h6>
        </OverlayTrigger>

        <p className="card-text text-muted small mb-0">
          <span className="badge bg-light text-dark border me-1 fw-normal">
            {movie.genres[0]}
          </span>
          • {movie.year}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
