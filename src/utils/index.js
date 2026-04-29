import React from 'react';
// import * as XLSX from 'xlsx';


export const SELECT_UNSELECT_NONE = '';
export const DEFAULT_LANGUAGE = 'en';
export const TABLE_FETCH_PAGE_SIZE = 20;
let BASE_URL_API = import.meta.env.VITE_BASE_URL;

export const hotKeysOptions = { enableOnTags: ['INPUT', 'TEXTAREA', 'SELECT'] };


export function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (e) {
    return false;
  }
}




export const isObjEmpty = obj => Object.keys(obj).length === 0

export const compareOnKeyHtL = (key, type_of) => {
  if (type_of === 'date') {
    return function (a, b) {
      a = new Date(a[key]);
      b = new Date(b[key]);
      if (a < b) return 1;
      if (a > b) return -1;
      return 0;
    };
  } else {
    return function (a, b) {
      a = parseInt(a[key], 10);
      b = parseInt(b[key], 10);
      if (a < b) return 1;
      if (a > b) return -1;
      return 0;
    };
  }
}


export const MakeShortCutName = (Name) => {
  let chortcut = null
  if (Name) {
    chortcut = Name?.split(" ").map((word) => word[0]).join("");
  }
  return chortcut

}

export function urlImgPublic(fileName) {
  return import.meta.env.BASE_URL + "/icons/" + fileName;
}

export const isNotEmptyObject = (obj) => {
  return (
    obj &&
    Boolean(Object.keys(obj).length > 0));
}


export const checkExtinctions = (value) => {
  if (value) {
    let result = value.substring(value.length - 3);
    return result
  }
}

export const checkIfImage = (value) => {
  value = checkExtinctions(value);

  switch (value.toUpperCase()) {
    case "PNG":
    case "PEG":
    case "JPG":
    case "SVG":
    case "BMP":
    case "FIF":
      return (true)
    default:
      return (false)
  }
}

const isPropValuesEqual = (subject, target, propNames) =>
  propNames.every(propName => subject[propName] === target[propName]);

export const getUniqueItemsByProperties = (items, propNames) =>
  items.filter((item, index, array) =>
    index === array.findIndex(foundItem => isPropValuesEqual(foundItem, item, propNames))
  );



export const getUniqueItemsByPropertiesandsumprupunequal = (items, propNames) => {
  let result = items.reduce(function (r, a) {
    r[propNames.map((prop) => {
      if (typeof prop === 'string') {
        return a[prop]
      } else { return a[prop[0]][prop[1]] }
    })] = r[

    propNames.map((prop) => {
      if (typeof prop === 'string') {
        return a[prop]
      } else { return a[prop[0]][prop[1]] }
    })
    ] || [];
    r[propNames.map((prop) => {
      if (typeof prop === 'string') {
        return a[prop]
      } else { return a[prop[0]][prop[1]] }
    })].push(a);
    return r;
  }, Object.create(null));
  return result
}

export function getUniqueItemsByValue(items) {
  const uniqueIds = new Set(items.map((item) => item.value))

  const itemsWithUniqueIds = [...uniqueIds].map(value => items.find(item => item.value === value)).filter(Boolean)

  return itemsWithUniqueIds
}

export function isJsonString(str) {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
}
let timeoutId;

export function debounce(callback, delay) {
  return function () {
    const args = arguments;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback.apply(null, args);
    }, delay);
  };
}

export function groupBy(array, key) {
  // Step 1: Group by key
  const groupedObj = array.reduce((accumulator, currentItem) => {
    // If the accumulator doesn't have a property for this key, create it
    if (!accumulator[currentItem[key]]) {
      accumulator[currentItem[key]] = [];
    }
    // Append the current item to the array for this key
    accumulator[currentItem[key]].push(currentItem);
    return accumulator;
  }, {});
  // Step 2: Transform into desired array format
  const resultArray = Object.keys(groupedObj).map(keyValue => ({
    key: keyValue,
    items: groupedObj[keyValue],
  }));

  return resultArray;
}

export function removeHtmlTags(html) {
  if (html) {
    return html.replace(/<[^>]*>/g, '');
  }
}

export function convertStringToSlug(value) {
  if (value) {
    return value.replace(/\s+/g, '_').toLowerCase();
  } else {
    return ''
  }
}

export const uploadAcceptFiles = "image/*,.pdf,.xlsx,.xls,.doc,.docx"

export const hasRealContent = (messageString) => {
  try {
    const messageObj = typeof messageString === 'string' ? JSON.parse(messageString) : messageString;
    const ops = Array.isArray(messageObj) ? messageObj : messageObj.ops;

    if (ops && Array.isArray(ops)) {
      return ops.some(op => {
        if (op.insert && typeof op.insert === 'string') {
          return op.insert.replace(/\s+/g, '').length > 0;
        }
        return false;
      });
    }
  } catch (error) {
    console.error("Error parsing message:", error);
  }
  return false;
}

export const getBaseURLMedia = () => {
  return `${BASE_URL_API}/api/admin/media`;
};

export const getImageUrl = (id, size) => {
  if (id) {
    return `${getBaseURLMedia()}/${id}`
  } else {
    return ""
  }
}
export const convertKBToMB = (size) => {
  return (size / 1024 / 1024).toFixed(2);
}

export const generateColorFromText = (text) => {
  const normalizedText = text.toUpperCase().trim();
  let hash = 0;
  for (let i = 0; i < normalizedText.length; i++) {
    hash = normalizedText.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash % 360);
  const saturation = 50 + (hash % 50);
  const lightness = 40 + (hash % 30);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

export const generateShortName = (name) => {
  if (name) {
    const words = name.split(" ");
    const initials = words.slice(0, 3).map(word => (word && word !== "null") ? word.charAt(0).toUpperCase() : "");
    return initials.join("");
  } else {
    return ""
  }
}

export function getBrowserInfo() {
  const userAgent = navigator.userAgent;
  const browserInfo = {
    name: '',
    version: '',
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled,
    screenResolution: {
      width: window.screen.width,
      height: window.screen.height
    }
  };

  // Detect browser name and version
  if (userAgent.includes('Firefox/')) {
    browserInfo.name = 'Firefox';
    browserInfo.version = userAgent.split('Firefox/')[1];
  } else if (userAgent.includes('Chrome/')) {
    browserInfo.name = 'Chrome';
    browserInfo.version = userAgent.split('Chrome/')[1].split(' ')[0];
  } else if (userAgent.includes('Safari/')) {
    browserInfo.name = 'Safari';
    browserInfo.version = userAgent.split('Version/')[1].split(' ')[0];
  } else if (userAgent.includes('Edge/')) {
    browserInfo.name = 'Edge';
    browserInfo.version = userAgent.split('Edge/')[1];
  } else if (userAgent.includes('MSIE ')) {
    browserInfo.name = 'Internet Explorer';
    browserInfo.version = userAgent.split('MSIE ')[1].split(';')[0];
  }

  return browserInfo;
}

export const exportToExcel = (data, fileName = 'export.xlsx', sheetName = 'Sheet1') => {
  try {
    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(data);

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);

    // Generate Excel file and trigger download
    XLSX.writeFile(wb, fileName);

    return true;
  } catch (error) {
    console.error("Export error:", error);
    return false;
  }
};


export const exportToCSV = (data, fileName = 'export.csv') => {
  let csvContent;
  
  if (typeof data === 'string') {
    // If data is already a CSV string, use it directly
    csvContent = data;
  } else if (Array.isArray(data) && data.length > 0) {
    // If data is an array of objects, convert it to CSV
    csvContent = data.map(row => Object.values(row).join(',')).join('\n');
  } else {
    console.error('Invalid data format for CSV export');
    return;
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}


export const convertObjectToQueryArray=(obj)=>{
  let urlParams = [];
  if(obj){
    for(let index=0;index<Object.keys(obj).length;index++){
      const element = Object.keys(obj)[index];
      let newObj = {key:element,value:obj[element]}
      urlParams.push(newObj)
    }
  }
  return urlParams;
}


export const sortingTranslationsByCode = (languageBackEnd, translations) => {
  const codeToIndex = {};
  languageBackEnd.forEach((lang, index) => {
    codeToIndex[lang.code] = index;
  });
  
  const sortedTranslations = translations.sort((a, b) => {
    const indexA = codeToIndex[a.code] !== undefined ? codeToIndex[a.code] : Infinity;
    const indexB = codeToIndex[b.code] !== undefined ? codeToIndex[b.code] : Infinity;
    return indexA - indexB;
  });
  
  return sortedTranslations;
}