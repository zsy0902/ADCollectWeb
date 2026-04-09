import { memo, useMemo, type CSSProperties } from "react";

interface ScoreSelectorProps {
  name: string;
  max: number;
  value: number | null;
  onChange: (next: number) => void;
}

const ScoreSelector = ({ name, max, value, onChange }: ScoreSelectorProps) => {
  const options = useMemo(() => Array.from({ length: max + 1 }, (_, idx) => idx), [max]);

  return (
    <div className="score-group">
      {options.map((score) => {
        const radioId = `${name}-${score}`;
        const selected = value === score;
        const labelStyle = { ["--size" as string]: `${14 + score * 5}px` } as CSSProperties;
        return (
          <div key={radioId} className="score-option">
            <input
              id={radioId}
              type="radio"
              checked={selected}
              onChange={() => onChange(score)}
              name={name}
            />
            <label htmlFor={radioId} style={labelStyle}>
              {score}
            </label>
          </div>
        );
      })}
    </div>
  );
};

export default memo(ScoreSelector);
