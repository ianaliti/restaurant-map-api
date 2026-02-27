function required(name) {
  const value = process.env[name];
  if (!value) {
    const err = new Error(`Missing required environment variable: ${name}`);
    err.code = "ENV_MISSING";
    throw err;
  }
  return value;
}

function optional(name, fallback) {
  const value = process.env[name];
  return value == null || value === "" ? fallback : value;
}

module.exports = {
  required,
  optional,
};

