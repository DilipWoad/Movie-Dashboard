import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { House, Search, TextAlignJustify } from "lucide-react";
import MovieCard from "./components/MovieCard";
import axios from "axios";
import { BASE_URL } from "./constant";
import PageNavButton from "./components/PageNavButton";
import SkeletonUI from "./components/SkeletonUI";
function App() {
  const [moviesDetails, setMoviesDetails] = useState(null);
  const [menuClick, setMenuClick] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [inputPage, setInputPage] = useState(1);

  const handleMenuClick = () => {
    setMenuClick(!menuClick);
  };

  const getMovies = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/movies?page=${pageNumber}`);
      setMoviesDetails(res.data);
    } catch (error) {
      console.error("Error while fetching the movies :: ", error.message);
    }
  };

  const handlePageSubmit=(e)=>{
    e.preventDefault();
    setPageNumber(inputPage);
  }

  useEffect(() => {
    getMovies();
  }, [pageNumber]);

  return (
    <>
      <div className="d-flex vh-100" style={{ backgroundColor: "#f4f7f6" }}>
        <div
          className="flex-shrink-0"
          style={{
            backgroundColor: "#1e222d",
            color: "white",
            width: menuClick ? "80px" : "200px",
            overflowX: "hidden",
            height: "100%",
          }}
        >
          <div
            className={`d-flex align-items-center px-3 ${menuClick ? "justify-content-center" : "justify-content-between"}`}
            style={{ height: "64px" }}
          >
            <h4 className={`mb-0 fw-bold ${menuClick ? "d-none" : ""}`}>
              Logo
            </h4>
            <TextAlignJustify
              className="cursor-pointer"
              onClick={handleMenuClick}
              size={20}
              color="#8c98a4"
            />
          </div>
          <div
            className={`d-flex align-items-center py-3 px-3 ${menuClick ? "justify-content-center" : "justify-content-start gap-2"}`}
            style={{
              backgroundColor: "#272c39",
              borderLeft: "3px solid white",
            }}
          >
            <House size={20} />
            <h6 className={`mt-2 mb-0 ${menuClick ? "d-none" : ""}`}>
              Dashboard
            </h6>
          </div>
        </div>
        <div className="flex-grow-1 d-flex flex-column overflow-hidden">
          <div
            className="bg-white border-bottom d-flex justify-content-between align-items-center px-4 flex-shrink-0"
            style={{ height: "64px" }}
          >
            <div className="d-flex gap-4 align-items-center">
              <h6 className="mb-0 fw-bold">DASHBOARD</h6>
              <h6 className="mb-0 text-muted">MOVIES</h6>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Search className="text-muted" size={20} />
              <div
                className="rounded-circle d-flex justify-content-center align-items-center"
                style={{ width: "40px", height: "40px", background: "#0084c7" }}
              >
                <span style={{ color: "white" }}>JD</span>
              </div>
            </div>
          </div>
          <div className="d-flex flex-column px-4 py-4 gap-4 overflow-auto flex-grow-1">
            <div className="d-flex align-items-center mb-2">
              <h3 className="fw-bold mb-0 me-3">Dashboard</h3>
              <div
                className="d-flex align-items-center gap-2 text-uppercase text-secondary mt-1"
                style={{ fontSize: "0.80rem", letterSpacing: "0.5px" }}
              >
                <span>Home</span>
                <span>&gt;</span>
                <span>Movie Dashboard</span>
              </div>
            </div>
            <div className="border-0 shadow-sm position-relative rounded-3 bg-white">
              <div
                className="p-3"
                style={{
                  backgroundColor: "#eaeaea",
                  borderTopLeftRadius: "inherit",
                  borderTopRightRadius: "inherit",
                }}
              >
                <h5 className="fw-bold mb-1 text-dark">Hello, John Doe</h5>
                <p
                  className="text-secondary mb-0"
                  style={{ fontSize: "0.85rem" }}
                >
                  Administrator
                </p>
              </div>
              <div className="p-3 bg-white rounded-bottom">
                <h5 className="fw-bold mb-1 text-dark">{155 * 5 + 2 ?? 0}</h5>
                <p
                  className="text-secondary mb-0"
                  style={{ fontSize: "0.85rem" }}
                >
                  Total Movies
                </p>
              </div>
              <div
                className="position-absolute translate-middle-y rounded-circle d-flex justify-content-center align-items-center text-white fw-bold shadow-sm"
                style={{
                  top: "50%",
                  right: "40px",
                  width: "80px",
                  height: "80px",
                  fontSize: "1.8rem",
                  backgroundColor: "#0084c7",
                  border: "4px solid white",
                }}
              >
                JD
              </div>
            </div>
            <div
              className="d-flex flex-column bg-white rounded border"
              style={{ flex: 2 }}
            >
              <div className="p-3 border-bottom">
                <h5 className="mb-0 fw-bold">Top Rated Movies Collection</h5>
              </div>
              <div
                className="d-flex flex-wrap justify-content-between p-3 gap-3"
                style={{ flex: 1 }}
              >
                {moviesDetails ?moviesDetails.movies.map((movie) => (
                  <MovieCard key={movie._id} movie={movie} />
                )) : <><SkeletonUI/><SkeletonUI/><SkeletonUI/><SkeletonUI/><SkeletonUI/></>}
              </div>
              <div className="border-top d-flex justify-content-between align-items-center px-3 py-2">
                <div style={{ flex: 1 }}></div>
                <div
                  className="d-flex justify-content-center align-items-center gap-2 user-select-none"
                  style={{ flex: 1 }}
                >
                  <PageNavButton
                    pageNumber={pageNumber}
                    moviesDetails={moviesDetails}
                    symbol={"prev"}
                    toolTip={"prev"}
                    placement={"left"}
                    setPageNumber={setPageNumber}
                    setInputPage={setInputPage}
                  />
                  <form onSubmit={handlePageSubmit} className="d-flex align-items-center gap-2">
                    <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                      Page
                    </span>
                    <input
                      type="text"
                      className="form-control text-center p-1"
                      style={{ width: "60px", height: "32px" }}
                      value={inputPage}
                      onChange={(e) => setInputPage(e.target.value)}
                      min={1}
                      max={moviesDetails?.totalPages || 156}
                    />
                    <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                      of {moviesDetails?.totalPages || 156}
                    </span>
                  </form>

                  <PageNavButton
                    pageNumber={pageNumber}
                    moviesDetails={moviesDetails}
                    symbol={"next"}
                    toolTip={"next"}
                    placement={"right"}
                    setPageNumber={setPageNumber}
                    setInputPage={setInputPage}
                  />
                </div>

                {/* 3. Right side (Showing text pushed to the end) */}
                <div className="text-end" style={{ flex: 1 }}>
                  <p className="mb-0 text-muted" style={{ fontSize: "0.9rem" }}>
                    {`Showing ${pageNumber * 5 - 5 + 1} to ${pageNumber * 5} of ${155 * 5 + 2} entries`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
