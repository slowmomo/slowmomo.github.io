// 글자를 클립보드에 복사합니다. 복사하지 못하면 false를 돌려줍니다.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
