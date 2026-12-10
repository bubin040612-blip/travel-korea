/** 낱말 끝 글자에 받침이 있는지 보고 알맞은 조사를 붙입니다. 예: josa("부산", "은/는") → "부산은" */
export function josa(word: string, pair: "은/는" | "이/가" | "을/를" | "과/와") {
  const code = word.charCodeAt(word.length - 1);
  const isHangul = code >= 0xac00 && code <= 0xd7a3;
  const hasFinal = isHangul && (code - 0xac00) % 28 !== 0;
  const [withFinal, withoutFinal] = pair.split("/");
  return word + (hasFinal ? withFinal : withoutFinal);
}
