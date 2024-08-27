import BlockWithHeader from "./BlockWithHeader.tsx";
import {
  ClosingRepairData,
  ClosingRepairHeader,
  ExteriorWorksData,
  ExteriorWorksHeader, HouseWorkData,
  HouseWorkHeader,
  InteriorWorksData,
  InteriorWorksHeader, OdorEliminationData, OdorEliminationHeader, OurAdvantagesData, OurAdvantagesHeader
} from "./Data.ts";

export default function OurServicesBlock() {
  return (
    <div className="flex flex-col space-y-4 px-4">
      <BlockWithHeader header={InteriorWorksHeader} data={InteriorWorksData}/>
      <BlockWithHeader header={ExteriorWorksHeader} data={ExteriorWorksData}/>
      <BlockWithHeader header={HouseWorkHeader} data={HouseWorkData}/>
      <BlockWithHeader header={OdorEliminationHeader} data={OdorEliminationData}/>
      <BlockWithHeader header={ClosingRepairHeader} data={ClosingRepairData}/>
      <BlockWithHeader header={OurAdvantagesHeader} data={OurAdvantagesData} showDash={false}/>
    </div>
  );
}