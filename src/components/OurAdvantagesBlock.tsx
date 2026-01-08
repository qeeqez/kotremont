import BlockWithHeader from "./BlockWithHeader.tsx";
import {OurAdvantagesData, OurAdvantagesHeader} from "./Data.ts";

export default function OurAdvantagesBlock() {
  return (
    <div className="flex flex-col space-y-4 px-4">
      <BlockWithHeader header={OurAdvantagesHeader} data={OurAdvantagesData} showDash={false} />
    </div>
  );
}
