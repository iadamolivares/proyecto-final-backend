import { useEffect, useState } from "react";
import "./styles/Home.css";

function Home() {
  const [films, setFilms] = useState([]);
  const [title, setTitle] = useState("");
  const [year, setYear] = useState(0);
  const [genre, setGenre] = useState("");

  const fetchFilms = async () => {
    const response = await fetch(
      "https://api-utn-films-zwr2.onrender.com/films",
      {
        method: "GET",
        headers: {
          authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTE3OWU5Mzg2ODRiZDQ0ZWQwMDE3MiIsIm5hbWUiOiJOYWNobyIsImVtYWlsIjoiaWduYWNpb0BnbWFpbC5jb20iLCJpYXQiOjE3OTYzMTE2OTAsImV4cCI6MTc5NjMxNTI5MH0._TobfUDAEjny4mmMvNg6Nr43RIJi7dMqFWsMoSsWXlo",
        },
      },
    );
    if (response.ok) {
      const info = await response.json();
      setFilms(info.data);
    }
  };

  useEffect(() => {
    fetchFilms();
  }, []);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const newFilm = { title, year, genre };

      const response = await fetch(
        "https://api-utn-films-zwr2.onrender.com/films",
        {
          method: "POST",
          headers: {
            authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTEwM2Y5M2I2MzhlOTVhYTZkNGMxOCIsIm5hbWUiOiJOYWNobyIsImVtYWlsIjoibmFjaG9vQGdtYWlsLmNvbSIsImlhdCI6MTc5NjI4MDc3MiwiZXhwIjoxNzk2Mjg0MzcyfQ.okCyeyVDqB5O_NXOAl3Q6G8_nJw9x9qRC1KVru1E2L4",
            "content-type": "application/json",
          },
          body: JSON.stringify(newFilm),
        },
      );
      if (response.ok) {
        const info = await response.json();
        console.log(info.data)
        setFilms([...films, info.data]);

        setTitle("")
        setYear(0)
        setGenre("")
      }
    } catch (error) {
      console.log(error)
    }
  };
  return (
    <>
      <main id="home">
        <h1>Las 70 mejores peliculas según YO</h1>
        <section id="form">
          <h2>Agregar Pelicula</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="nombre de la pelicula"
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="number"
              placeholder="año de estreno"
              onChange={(e) => setYear(e.target.value)}
            />
            <input
              type="text"
              placeholder="genero"
              onChange={(e) => setGenre(e.target.value)}
            />
            <button>Agregar pelicula</button>
          </form>
        </section>
        <section id="films">
          {films.map((film) => {
            return (
              <div key={film._id}>
                <h2>{film.title}</h2>
                <h3>Año de estreno: {film.year}</h3>
                <p>Genero: {film.genre}</p>
                <button>Borrar</button>
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
}

export default Home;
