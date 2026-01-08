import classNames from "classnames";
import SubHeader from "./SubHeader";

interface Props {
  className?: string;
}

export default function Header({className}: Props) {
  return (
    <div className={classNames("flex flex-col justify-center items-center space-y-2", className)}>
      <p className="text-4xl font-black uppercase tracking-tight text-center">Кот Ремонт</p>
      <SubHeader />
    </div>
  );
}
