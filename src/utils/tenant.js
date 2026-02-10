// const tenantAutoHostNameList = [
//   {
//     development: 'ka-chery-dev.mychery.com',
//     test: 'ka-chery-sit.mychery.com',
//     uat: 'keyaccount-uat.mychery.com',
//     production: 'keyaccount.mychery.com'
//   }[import.meta.env.MODE]
// ]

export const getDefaultTenant = (matchHost) => {
  // if (matchHost && isMatchedHost()) {
  //   return {
  //     id: '10000888',
  //     code: '10000888'
  //   }
  // }
  return {
    id: import.meta.env.VITE_DEFAULT_TENANTID,
    code: import.meta.env.VITE_DEFAULT_TENANTCODE
  }
}

// export const isMatchedHost = () => {
//   return tenantAutoHostNameList.includes(location.hostname)
// }
