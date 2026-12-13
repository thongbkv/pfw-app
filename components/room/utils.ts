import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import { formatDate } from "@/utils";

const fields = [
  "BuildingId",
  "CityId",
  "DistrictId",
  "WardId",
  "StreetId",
  "LeaseStatusId",
  "FromDate",
  "ToDate",
  "Keyword",
  "OrderId",
  "UserName",
  "WorkerName",
  "PriceMin",
  "PriceMax",
  "AcreageMin",
  "AcreageMax",
  "TypeId",
  "FloorId",
  "DirectionId",
  "BathRoomNumber",
  "OccupancyMax",
  "Policy",
  "CommonAmenity",
  "Furniture",
  "Convenience",
  "PageIndex",
  "PageSize",
];

const filterOrdered = [
  "BuildingId",
  "CityId",
  "DistrictId",
  "WardId",
  "StreetId",
  "LeaseStatusId",
  "Date",
  "Keyword",
  "OrderId",
  "UserName",
  "WorkerName",
  "Price",
  "Acreage",
  "TypeId_1_2_3_4_5",
  "FloorId_0_1_2_3_4_5_6_7_8_9_10_11",
  "DirectionId_1_2_3_4_5",
  "BathRoomNumber_1_2",
  "OccupancyMax_1_2_3_4",
  "Policy_1_2_3_4",
  "CommonAmenity",
  "Furniture",
  "Convenience",
];

const fieldsSet = new Set(fields);

export const buildListFilterNames = (paramsData: any) => {
  const result: any[] = [];
  filterOrdered.forEach((field) => {
    if (field === "Date") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["FromDate", "ToDate"],
        });
      }
    } else if (field === "Price") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["PriceMin", "PriceMax"],
        });
      }
    } else if (field === "Acreage") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["AcreageMin", "AcreageMax"],
        });
      }
    } else if (field === "TypeId_1_2_3_4_5") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`TypeId_${id}`]) {
          result.push({
            listField: `TypeId_${id}`,

            label: paramsData[`TypeId_${id}`],
            field: "TypeId",
            value: id,
          });
        }
      });
    } else if (field === "FloorId_0_1_2_3_4_5_6_7_8_9_10_11") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "DirectionId_1_2_3_4_5") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "BathRoomNumber_1_2") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "OccupancyMax_1_2_3_4") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "Policy_1_2_3_4") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "CityId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["CityId", "DistrictId", "WardId", "StreetId"],
          label: paramsData[field],
          field: ["CityId", "DistrictId", "WardId", "StreetId"],
        });
      }
    } else if (field === "DistrictId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["DistrictId", "WardId", "StreetId"],
          label: paramsData[field],
          field: ["DistrictId", "WardId", "StreetId"],
        });
      }
    } else if (field === "WardId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["WardId", "StreetId"],
          label: paramsData[field],
          field: ["WardId", "StreetId"],
        });
      }
    } else if (["CommonAmenity", "Furniture", "Convenience"].includes(field)) {
      const commonAmenityFields = Object.keys(paramsData).filter((f) => f.match(`${field}_`))

      commonAmenityFields.forEach((sfield) => {
        const id = sfield.split('_')[1];
        if (paramsData[`${field}_${id}`]) {
          result.push({
            listField: `${field}_${id}`,

            label: paramsData[`${field}_${id}`],
            field: field,
            value: id,
          });
        }
      });
    } else {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: [field],
        });
      }
    }
  });

  return result;
};

export const serializeSearchParams = (params: { [key: string]: any }) => {
  const result: any = {};
  Object.keys(params).forEach((key) => {
    if (fieldsSet.has(key) && (params[key] === 0 || params[key])) {
      let value = params[key];
      if (key === "ToDate" || key === "FromDate") {
        value = formatDate(params[key], {
          valueFormat: DATE_FORMAT,
          outputFormat: UPDATE_DATE_FORMAT,
        });
      }
      result[key] = value;
    }
  });

  return result;
};

// Ảnh nằm trong MediaJson, video nằm riêng ở VideoUrls: mọi nơi chia sẻ/tải về phải gộp cả hai
export function getRoomMedias(apartment: any): any[] {
  const videos = (apartment?.VideoUrls || []).map((video: string) => ({
    MediaUrl: video,
    type: "video",
  }));

  return [...JSON.parse(apartment?.MediaJson || "[]"), ...videos];
}
