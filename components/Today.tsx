"use client";
import { useEffect, useState } from "react";

// 맨 위 검은 띠의 오늘 날짜. 방문자 브라우저 기준으로, 그 나라 표기 방식으로 보여줍니다.
export default function Today({ lang }: { lang: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    setText(new Intl.DateTimeFormat(lang, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date()));
  }, [lang]);
  return <span>{text || " "}</span>;
}
