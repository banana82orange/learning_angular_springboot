export interface Permission extends commonPermission {
  update?: boolean;
  editActiveStatus?: boolean;
}

export interface commonPermission {
  search?: boolean;
  add?: boolean;
  edit?: boolean;
  view?: boolean;
  delete?: boolean;
  export?: boolean;
  upload?: boolean;
}
