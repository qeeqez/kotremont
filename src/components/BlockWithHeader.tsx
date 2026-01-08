interface Props {
  header: string;
  data: string[];
  showDash?: boolean;
}

export default function BlockWithHeader({header, data, showDash = true}: Props) {
  return (
    <div className="flex flex-col">
      <div className="font-bold text-xl bg-[#f9e11b] px-2 py-1">{header}</div>
      <div className="p-2">
        {data.map((item, i) => (
          <div key={i}>
            {showDash && "-"} {item}
          </div>
        ))}
      </div>
    </div>
  );
}
