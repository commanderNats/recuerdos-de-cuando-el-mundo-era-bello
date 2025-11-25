import chihiro from "../assets/61ON14PVzoL._UF894,1000_QL80_.jpg";
import jinubaby from "../assets/81ZJee0YoIL._UF894,1000_QL80_.jpg";
import eve from "../assets/descarga.webp";
import akira from "../assets/akiraPoster.jpg";
import sponge from "../assets/spongebob.jpg";

interface Movie {
  title?: string;
  year?: number;
  poster?: string;
  genre?: string;
  rating?: string;
  country?: string;
  director?: string;
}

export const ExampleMovies: { [id: string]: Movie } = {
  0o1: {
    title: "Spirited Away",
    year: 2001,
    poster: chihiro,
    genre: "Fantasy, adventure",
    rating: "Japan",
    country: "4.8",
    director: "Hayao Miyazaki"
  },
  0o2: {
    title: "KPop Demon Hunters",
    year: 2025,
    poster: jinubaby,
    genre: "Musical, Action",
    rating: "4.7",
    country: "South Korea, United States",
    director: "Maggie Kang"
  },
  0o3: {
    title: "Wall-E",
    year: 2008,
    poster: eve,
    genre: "Adventure, Sci-fi",
    rating: "4.2",
    country: "United States",
    director: "Andrew Stanton"
  },

  0o4: {
    title: "Akira",
    year: 1988,
    poster: akira,
    genre: "Action, Sci-fi",
    rating: "4.3",
    country: "Japan",
    director: "Katsuhiro Otomo"
  },

  0o5: {
    title: "The Spongebob Squarepants Movie",
    year: 2004,
    poster: sponge,
    genre: "Family, Adventure",
    rating: "3.4",
    country: "United States",
    director: "Andrew Stanton"
  },
};
