"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {fx} from "@/lib/fx";
export default function Fx(){const path=usePathname();useEffect(()=>fx(),[path]);return null}
