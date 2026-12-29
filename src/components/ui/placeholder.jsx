import "../css/placeholder.css"

const imageStyle = {
    height: "50%",
    width: "50%",
}

function ImagePlaceholder({title, permalink, explanation, hdurl }) {
  return (
    <div className="placeholder">
      <h3>{title}</h3>


      <img src={hdurl} alt={title} style={imageStyle}/>

      <div
        className="explanation"
        dangerouslySetInnerHTML={{ __html: explanation }}
      />

      <a href={permalink} target="_blank" rel="noopener noreferrer">
        Read More!
      </a>
    </div>
  );
}

export default ImagePlaceholder;
