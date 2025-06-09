export const requiredValidate = (item: any = {}, fields: string[]) => {
  let valid = true;
  let errors: any = {};
  const requiredFields = fields

  requiredFields.forEach(field => {
    if (item[field] === null || item[field] === undefined || (typeof(item[field]) === 'string' ? !item[field].length : (Array.isArray(item[field]) ? !item[field].length : (item[field] !== false && !item[field])))) {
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