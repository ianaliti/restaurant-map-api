const { auth } = require("express-oauth2-jwt-bearer");

let jwtMiddleware = null;

function checkJwt(req, res, next) {
  if (!jwtMiddleware) {
    const issuerBaseURL = process.env.AUTH0_ISSUER_BASE_URL;
    const audience = process.env.AUTH0_AUDIENCE;

    if (!issuerBaseURL || !audience) {
      return res.status(500).json({
        error: "AUTH0_NOT_CONFIGURED",
        message:
          "Set AUTH0_ISSUER_BASE_URL and AUTH0_AUDIENCE to enable JWT auth.",
      });
    }

    jwtMiddleware = auth({
      issuerBaseURL,
      audience,
      tokenSigningAlg: "RS256",
    });
  }

  return jwtMiddleware(req, res, next);
}

module.exports = { checkJwt };

