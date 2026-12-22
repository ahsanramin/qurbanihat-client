"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimalDetails } from "@/components/details";
function Inner(){ const sp=useSearchParams(); return <AnimalDetails id={Number(sp.get("id")||1)}/>; }
export default function Page(){ return <Suspense><Inner/></Suspense>; }
