export const pageConfig = {
  pageTitle: 'Filter Form with DataTable',
  adjectiveTitle: 'Users',
  singularTitle: 'User',
  crudOperation: true,
};

export const crudConfig = {
  tableName: 'users',
  serverValidation: {
    email: 'required|unique',
  },
  fileUpload: true,
  fileDestination: 'users',
  fileMemeType: ['jpg', 'jpeg', 'png'],
};
