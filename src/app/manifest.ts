import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Priyanshu Raj | MERN Full-Stack Developer",
    short_name: "Priyanshu Raj",
    start_url: "/",
    display: "standalone",
    background_color: "#15130F",
    theme_color: "#D9482B"
  };
}
