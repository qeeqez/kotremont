import { TypesOfWorksData } from "./Data.ts";

export default function TypesOfWorks() {
  return (
    <div className="grid grid-cols-2 gap-8 px-4 py-6 md:px-8">
      {TypesOfWorksData.map((category, index) => (
        <div key={index} className="flex flex-col items-start space-y-3">
          <h3 className="text-xl font-black uppercase tracking-tight">{category.title}</h3>
          <ul className="space-y-2">
            {category.items.map((item, idx) => (
              <li key={idx} className="text-base font-medium text-foreground/90">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
