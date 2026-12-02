import { getCollection } from "astro:content";
import data from "../content/site.json";
import { PROJECTS } from "../config";

export const site = data;

export async function getProjects() {
  const all = await getCollection("projects");
  return all.sort(
    (a, b) =>
      PROJECTS.findIndex((project) => project.id === a.id) -
      PROJECTS.findIndex((project) => project.id === b.id),
  );
}
