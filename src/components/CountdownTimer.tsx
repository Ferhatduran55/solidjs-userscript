import { createEffect, createSignal, onCleanup, Show } from 'solid-js';

export default function CountdownTimer(props: {
  date: string | number | Date;
}) {
  const [count, setCount] = createSignal(0);
  const [valid, setValid] = createSignal(false);
  const [amount, setAmount] = createSignal(1);
  createEffect(() => {
    const target = new Date(props.date).getTime();
    const isValid = Number.isFinite(target) && target > Date.now();
    setValid(isValid);
    if (!isValid) return;
    setCount(Math.floor((target - Date.now()) / 1000));
    const timer = setInterval(
      () => setCount((value) => Math.max(0, value - 1)),
      1000,
    );
    onCleanup(() => clearInterval(timer));
  });

  const text = () => {
    let remaining = Math.max(0, count());
    if (!remaining) return "Time's up!";
    const units = [
      ['year', 31536000],
      ['month', 2628000],
      ['week', 604800],
      ['day', 86400],
      ['hour', 3600],
      ['minute', 60],
      ['second', 1],
    ] as const;
    return units
      .flatMap(([name, size]) => {
        const value = Math.floor(remaining / size);
        remaining %= size;
        return value ? [`${value} ${name}${value === 1 ? '' : 's'}`] : [];
      })
      .join(' ');
  };

  return (
    <Show
      when={valid()}
      fallback={
        <span class="text-4xl text-red-700 text-center py-20">
          Invalid date
        </span>
      }
    >
      <div class="text-center">
        <label>
          Seconds to adjust{' '}
          <input
            type="number"
            min="1"
            value={amount()}
            onInput={(event) =>
              setAmount(Math.max(1, Number(event.currentTarget.value) || 1))
            }
          />
        </label>
        <button
          type="button"
          onClick={() => setCount((value) => value + amount())}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setCount((value) => Math.max(0, value - amount()))}
        >
          -
        </button>
        <div class="text-4xl text-green-700">{text()}</div>
      </div>
    </Show>
  );
}
