import BlockWithHeader from "./BlockWithHeader.tsx";
import {
  ExteriorWorksData,
  ExteriorWorksHeader,
  HouseWorkData,
  HouseWorkHeader,
  InteriorWorksData,
  InteriorWorksHeader,
  ManufacturingAndInstallationData,
  ManufacturingAndInstallationHeader,
  OdorEliminationData,
  OdorEliminationHeader,
} from "./Data.ts";

export default function OurServicesBlock() {
  return (
    <div className="flex flex-col space-y-4 px-4">
      <BlockWithHeader header={InteriorWorksHeader} data={InteriorWorksData} />
      <BlockWithHeader header={ExteriorWorksHeader} data={ExteriorWorksData} />
      <BlockWithHeader header={ManufacturingAndInstallationHeader} data={ManufacturingAndInstallationData} />
      <BlockWithHeader header={OdorEliminationHeader} data={OdorEliminationData} />
      <BlockWithHeader header={HouseWorkHeader} data={HouseWorkData} />
      {/* TODO do not show clothes repair*/}
      {/*<BlockWithHeader header={ClosingRepairHeader} data={ClosingRepairData}/>*/}
    </div>
  );
}
