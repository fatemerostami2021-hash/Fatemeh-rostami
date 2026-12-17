"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TopBar } from "./top-bar";
import { SiteSearch } from "./site-search";
export function SiteHeader({locale,isAbout=false,isContact=false,service,path}:{path?:string;service?:string;locale:"fa"|"en";isAbout?:boolean;isContact?:boolean}){
 const [theme,setTheme]=useState<"dark"|"light">("dark");
 useEffect(()=>{const saved=localStorage.getItem("portfolio-theme");const next=saved==="light"||saved==="dark"?saved:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=next;requestAnimationFrame(()=>setTheme(next));},[]);
 function toggleTheme(){const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("portfolio-theme",next);setTheme(next)}
 const fa=locale==="fa"; const home=fa?"/":"/en"; const about=fa?"/about":"/en/about"; const section=(id:string)=>service?`${home}#${id}`:path?`${home}#${id}`:isAbout?`#${id}`:`${home}#${id}`;
 return <><TopBar fa={fa}/><header className="topbar"><a className="brand-logo" href={home} aria-label="Fatemeh Rostami"><Image src="/brand/fatemeh-rostami.webp" alt="Fatemeh Rostami FR logo" width={210} height={200} priority/></a><nav aria-label={fa?"پیمایش اصلی":"Main navigation"}><a href={home}>{fa?"صفحه اصلی":"Home"}</a><a href={section("services")}>{fa?"خدمات":"Services"}</a><a href={section("work")}>{fa?"پروژه‌ها":"Projects"}</a><a href={about}>{fa?"درباره ما":"About"}</a><a href={fa?"/blog":"/en/blog"}>{fa?"بلاگ":"Blog"}</a></nav><div className="head-actions"><SiteSearch locale={locale}/><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={fa?"تغییر تم روشن و تیره":"Toggle light and dark theme"}>{theme==="dark"?"☼":"◐"}</button><a className="lang" href={path?(fa?`/en${path}`:path):service?`${fa?"/en":""}/services/${service}`:fa? (isAbout?"/en/about":isContact?"/en/contact":"/en"):(isAbout?"/about":isContact?"/contact":"/")}><Image src={fa?"/brand/flags/gb.svg":"/brand/flags/ir.svg"} alt="" aria-hidden width={22} height={15}/><span>{fa?"English":"فارسی"}</span></a><a className="contact-link" href={fa?"/contact":"/en/contact"}>{fa?"تماس":"Contact"} <span>↗</span></a></div></header></>
}
