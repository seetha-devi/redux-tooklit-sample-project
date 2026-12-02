const userConfig = {
  theme: {
    color: "red"
  },
  settings: {
    showLegend: false
  }
};

const defaultConfig = {
  theme: {
    color: "blue",
    fontSize: 14
  },
  settings: {
    showLegend: true,
    showGrid: true
  }
};

function isObject(value) {
  return value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);
}

function deepMerge(target, source) {

  const result = { ...target };

  for (const key in source) {

    if (
      isObject(source[key]) &&
      isObject(target[key])
    ) {

      result[key] = deepMerge(
        target[key],
        source[key]
      );

    } else if (Array.isArray(source[key])) {

      result[key] = [...source[key]];

    } else {

      result[key] = source[key];

    }

  }

  return result;
}

const mergedConfig = deepMerge(
  defaultConfig,
  userConfig
);

console.log(mergedConfig);