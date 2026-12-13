import { LOCALES, type Locale } from "./regions";
import { ARTICLES } from "./news";

/**
 * 기사가 1편 이상 발행된 나라 목록.
 *
 * JP·TW 기사가 0편인 상태에서 그 나라 방문자를 자동으로 그 나라 페이지로 보내면
 * "준비 중" 빈 화면만 보이므로, middleware 는 이 목록에 있는 나라로만 자동 이동시킨다.
 * 기사를 1편이라도 올리면(lib/news.ts 의 ARTICLES 에 locale:"ja" / "zh-tw" 추가) 자동으로 켜진다.
 * 나라를 손으로 껐다 켤 필요가 없도록, 값을 따로 적어 두지 않고 ARTICLES 에서 계산한다.
 */
export const LOCALES_WITH_ARTICLES: Locale[] = LOCALES.filter((locale) =>
  ARTICLES.some((a) => a.locale === locale),
);

export function hasArticles(locale: Locale): boolean {
  return LOCALES_WITH_ARTICLES.includes(locale);
}
