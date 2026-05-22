//  配列からランダムに1つの要素を選ぶ
export const getRandomFromArray = <T>(array: Array<T>) => {
  if (Array.isArray(array)) {
    return array[Math.floor(Math.random() * array.length)];
  }
  return array;
};

// 配列からランダムに指定数の要素を選ぶ
export const getRandomMultipleFromArray = <T>(array: Array<T>, count: number): Array<T> => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, array.length));
};

// 配列をシャッフル
export const shuffleArray = <T>(array: Array<T>) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

// 真偽値判定
export const isTruthy = (value: string | undefined) => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === 'true' || normalized === '1';
};

// 指定時間待機
export async function wait(waitTime: number) {
  return new Promise((resolve) => setTimeout(resolve, waitTime));
}
