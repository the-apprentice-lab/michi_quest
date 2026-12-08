import { notFound } from "next/navigation";
import { PROJECTS, PROJECT_BY_ID } from "@/data/projects";
import Dossier from "./Dossier";

export const generateStaticParams = () => PROJECTS.map((p) => ({ id: p.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!PROJECT_BY_ID[id]) notFound();
  return <Dossier id={id} />;
}
