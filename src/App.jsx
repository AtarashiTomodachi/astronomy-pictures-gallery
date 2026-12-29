import ImagePlaceholder from "./components/ui/placeholder";
import nasaData from "./json/apod.json";
import "./App.css";

function App() {


  return (
    <>
      <div>
        <h1>NASA Astronomy Pictures</h1>

        {nasaData.map((item) => (
          <ImagePlaceholder
            key={item.post_id}
            title={item.title}
            permalink={item.permalink}
            explanation={item.explanation}
            hdurl={item.hdurl}
          />
        ))}
      </div>
    </>
  );
}

export default App;
