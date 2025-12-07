export const requiredValidate = (item: any = {}, fields: string[]) => {
  let valid = true;
  let errors: any = {};
  const requiredFields = fields

  requiredFields.forEach(field => {
    const value = item[field];
    let isEmpty = false;

    if (value === null || value === undefined) {
      isEmpty = true;
    } else if (typeof value === 'string') {
      isEmpty = !value.length;
    } else if (Array.isArray(value)) {
      isEmpty = !value.length;
    } else if (typeof value === 'number') {
      isEmpty = isNaN(value);
    } else if (typeof value === 'boolean') {
      // false is a valid value, so it's not empty
      isEmpty = false;
    } else {
      // For other types (object, etc.), check if it's falsy but not false
      isEmpty = !value;
    }

    if (isEmpty) {
      valid = false;
      errors[field] = 'required';
    }
  })

  return {
    valid,
    errors,
  };
}

export const loadAllData = async ({ params, fetchHandler, listKey }: { params?: any, fetchHandler: any, listKey: string }): Promise<any[]> => {
  let allData: any[] = [];
  let currentPage = 1;
  let totalPages = 1;

  do {
    const response = await fetchHandler({
      params: { ...(params || {}), PageIndex: currentPage, PageSize: 500 },
    });
    allData = allData.concat(response.Data[listKey]);
    totalPages = response.Data.TotalPage;
    currentPage++;
  } while (currentPage <= totalPages);

  return allData;
};