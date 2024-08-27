import classNames from "classnames";

interface Props {
  className?: string;
}

export default function Header({className}: Props) {
  return (
    <div className={classNames(
      "flex flex-col justify-center items-center space-y-2",
      className
    )}>
      <p className="text-4xl font-black uppercase">Кот Ремонт</p>
      <SubHeader/>
    </div>
  );
}

function SubHeader() {
  return (
    <div className="flex flex-col justify-center items-center space-y-0">
      <p className="text-xl font-bold capitalize">Ремонт Без Хлопот</p>
      <p className="text-base">Вы озвучиваете проблему, мы ее решаем!</p>
    </div>
  );
}