// Placeholder for custom error handler middleware (Task 2)
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message
    });
};

module.exports = errorHandler;
