'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="text-center mt-10 text-red-500">
      <p className="mb-2 font-bold">문제가 발생했습니다!</p>
      <button onClick={() => reset()} className="text-sm text-blue-500 underline">다시 시도</button>
    </div>
  );
}