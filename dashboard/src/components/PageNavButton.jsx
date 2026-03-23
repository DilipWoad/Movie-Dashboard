import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";

const PageNavButton = ({
  pageNumber,
  moviesDetails,
  symbol,
  toolTip,
  placement,
  setPageNumber,
  setInputPage,
}) => {
  const renderNextTooltip = (props) => (
    <Tooltip id="div-tooltip" {...props}>
      {toolTip}
    </Tooltip>
  );

  const handlePageChange = (page) => {
    const maxPages = moviesDetails?.totalPages || 156;

    if (page >= 1 && page <= maxPages) {
      setPageNumber(page);
      setInputPage(page);
    } else {
      setInputPage(pageNumber);
    }
  };
  return (
    <OverlayTrigger
      placement={placement}
      delay={{ show: 250, hide: 400 }}
      overlay={renderNextTooltip}
    >
      <div
        className={`d-flex justify-content-center align-items-center fw-bold fs-5 ${pageNumber === (moviesDetails?.totalPages || 156) ? "text-muted opacity-50" : "text-dark cursor-pointer"}`}
        style={{
          width: "32px",
          height: "32px",
          cursor:
            pageNumber === (moviesDetails?.totalPages || 156)
              ? "default"
              : "pointer",
        }}
        onClick={() =>
          handlePageChange(symbol == "next" ? pageNumber + 1 : pageNumber - 1)
        }
      >
        {symbol === "next" ? ">" : "<"}
      </div>
    </OverlayTrigger>
  );
};

export default PageNavButton;
