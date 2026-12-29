// Log each request once its response has finished.
function requestLogger(req, res, next) {
  const startedAt = process.hrtime.bigint();

  res.on("finish", () => {
    const finishedAt = process.hrtime.bigint();
    const elapsedMs = Number(finishedAt - startedAt) / 1_000_000;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${elapsedMs.toFixed(2)} ms`
    );
  });

  next();
}

module.exports = requestLogger;
