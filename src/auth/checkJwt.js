const { auth } = require("express-oauth2-jwt-bearer");
const { required } = require("../config/env");

const checkJwt = auth({
  issuerBaseURL: required("AUTH0_ISSUER_BASE_URL"),
  audience: required("AUTH0_AUDIENCE"),
  tokenSigningAlg: "RS256",
});

module.exports = { checkJwt };

